import { BrowserWindow, ipcMain, net } from 'electron';
import { randomUUID } from 'crypto';
import fs from 'fs';
import path from 'path';
import { Readable, Transform } from 'stream';
import { pipeline } from 'stream/promises';
import type { ReadableStream as NodeReadableStream } from 'stream/web';

const PROGRESS_INTERVAL_MS = 100;

export function hookDownloadIpc(browserWindow: BrowserWindow) {
    ipcMain.handle('download:toTemporaryFile', async (event, downloadId: number, url: string, directory: string) => {
        await fs.promises.mkdir(directory, { recursive: true });
        const temporaryFile = path.join(directory, `${randomUUID()}.tmp`);

        let downloadedBytes = 0;
        let lastProgressTime = 0;

        const sendProgress = () => {
            if (!browserWindow.isDestroyed()) {
                browserWindow.webContents.send('download:progress', downloadId, downloadedBytes);
            }
        };

        const progressTracker = new Transform({
            transform(chunk: Buffer, _encoding, callback) {
                downloadedBytes += chunk.length;
                const now = Date.now();
                if (now - lastProgressTime >= PROGRESS_INTERVAL_MS) {
                    lastProgressTime = now;
                    sendProgress();
                }
                callback(null, chunk);
            }
        });

        try {
            const response = await net.fetch(url);
            if (!response.ok) {
                throw new Error(`Download failed with status ${response.status}`);
            }
            if (response.body === null) {
                throw new Error('Download failed as the response had no content');
            }

            await pipeline(
                Readable.fromWeb(response.body as unknown as NodeReadableStream),
                progressTracker,
                fs.createWriteStream(temporaryFile)
            );
            sendProgress();
            return temporaryFile;
        } catch (e) {
            await fs.promises.rm(temporaryFile, { force: true });
            throw e;
        }
    });
}
