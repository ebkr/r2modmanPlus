import { ipcRenderer } from 'electron/renderer';

let nextDownloadId = 0;
const progressCallbacks = new Map<number, (downloadedBytes: number) => void>();

ipcRenderer.on('download:progress', (_event, downloadId: number, downloadedBytes: number) => {
    progressCallbacks.get(downloadId)?.(downloadedBytes);
});

export async function downloadToTemporaryFile(
    url: string,
    directory: string,
    onProgress: (downloadedBytes: number) => void
): Promise<string> {
    const downloadId = nextDownloadId++;
    progressCallbacks.set(downloadId, onProgress);
    try {
        return await ipcRenderer.invoke('download:toTemporaryFile', downloadId, url, directory);
    } finally {
        progressCallbacks.delete(downloadId);
    }
}
