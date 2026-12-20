import ThunderstoreCombo from '../../model/ThunderstoreCombo';
import ZipExtract from '../installing/ZipExtract';
import R2Error from '../../model/errors/R2Error';
import PathResolver from '../../r2mm/manager/PathResolver';
import FsProvider from '../../providers/generic/file/FsProvider';
import ThunderstoreDownloaderProvider from '../../providers/ror2/downloading/ThunderstoreDownloaderProvider';
import * as DownloadUtils from '../../utils/DownloadUtils';
import { DownloadStatusEnum } from '../../model/enums/DownloadStatusEnum';
import path from '../../providers/node/path/path';

export default class BetterThunderstoreDownloader extends ThunderstoreDownloaderProvider {

    public async download(
        combos: ThunderstoreCombo[],
        ignoreCache: boolean,
        totalProgressCallback: (downloadedSize: number, modName: string, status: DownloadStatusEnum, err: R2Error | null) => void
    ): Promise<void> {
        if (combos.length === 0) {
            throw new R2Error('No mods to download', 'An empty list of mods was passed to the downloader');
        }

        let modInProgressName = combos[0]!.getMod().getName();
        let finishedModsDownloadedSize = 0;

        const singleModProgressCallback = (downloadedBytes: number, status: DownloadStatusEnum, err: R2Error | null) => {
            let modInProgressDownloadedSize;

            if (status === DownloadStatusEnum.FAILED) {
                throw err;
            } else if (status === DownloadStatusEnum.DOWNLOADING || status === DownloadStatusEnum.EXTRACTING) {
                modInProgressDownloadedSize = downloadedBytes;
            } else if (status === DownloadStatusEnum.EXTRACTED) {
                finishedModsDownloadedSize += downloadedBytes;
                modInProgressDownloadedSize = 0;
            } else {
                console.error(`Ignore unknown status code "${status}"`);
                return;
            }

            totalProgressCallback(
                finishedModsDownloadedSize + modInProgressDownloadedSize,
                modInProgressName,
                status,
                err
            );
        }

        for (const comboInProgress of combos) {
            modInProgressName = comboInProgress.getMod().getName();

            if (!ignoreCache && await DownloadUtils.isVersionAlreadyDownloaded(comboInProgress)) {
                singleModProgressCallback(0, DownloadStatusEnum.EXTRACTED, null);
                continue;
            }

            try {
                const temporaryFile = await this._downloadCombo(comboInProgress, singleModProgressCallback);
                await this._extractDownload(temporaryFile, comboInProgress, singleModProgressCallback);
                await DownloadUtils.markAsDownloadedFromOnline(comboInProgress);
            } catch(e) {
                throw R2Error.fromThrownValue(e, `Failed to download mod ${comboInProgress.getVersion().getFullName()}`);
            }
        }
    }

    private async _downloadCombo(combo: ThunderstoreCombo, callback: (downloadedBytes: number, status: DownloadStatusEnum, err: R2Error | null) => void): Promise<string> {
        return DownloadUtils.downloadToTemporaryFile(
            combo.getVersion().getDownloadUrl(),
            downloadedBytes => callback(downloadedBytes, DownloadStatusEnum.DOWNLOADING, null)
        );
    }

    private async _extractDownload(temporaryFile: string, combo: ThunderstoreCombo, callback: (downloadedBytes: number, status: DownloadStatusEnum, err: R2Error | null) => void): Promise<void> {
        const fs = FsProvider.instance;
        const comboSize = combo.getVersion().getFileSize();
        try {
            callback(comboSize, DownloadStatusEnum.EXTRACTING, null);
            await ZipExtract.extractAndDelete(
                path.join(PathResolver.MOD_ROOT, 'cache'),
                path.basename(temporaryFile),
                path.join(combo.getMod().getFullName(), combo.getVersion().getVersionNumber().toString()),
                (success: boolean, error?: R2Error) => {
                    if (success) {
                        callback(comboSize, DownloadStatusEnum.EXTRACTED, null);
                    } else {
                        callback(comboSize, DownloadStatusEnum.FAILED, error || null);
                    }
                }
            );
        } finally {
            if (await fs.exists(temporaryFile)) {
                await fs.unlink(temporaryFile);
            }
        }
    }

}
