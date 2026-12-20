import fs from 'fs';
import path from 'path';
import { Transform } from 'stream';
import { pipeline } from 'stream/promises';
import zlib from 'zlib';
import yauzl from 'yauzl';

export type ZipSource = string | Uint8Array;

export type ZipEntrySummary = {
    entryName: string;
    name: string;
    comment: string;
    isDirectory: boolean;
};

export async function extractZip(zip: ZipSource, outputFolder: string): Promise<void> {
    const targetRoot = path.resolve(outputFolder);
    const zipFile = await openZip(zip);

    for await (const entry of zipFile.eachEntry()) {
        const entryName = entry.fileNameRaw.toString('utf8').replace(/\\/g, '/');
        const destination = resolveEntryDestination(targetRoot, entryName);

        if (entryName.endsWith('/')) {
            await fs.promises.mkdir(destination, { recursive: true });
            continue;
        }

        await fs.promises.mkdir(path.dirname(destination), { recursive: true });
        await pipeline(
            await zipFile.openReadStreamPromise(entry),
            createCrcValidator(entry.crc32, entryName),
            fs.createWriteStream(destination)
        );

        const modifiedTime = entry.getLastModDate({ forceDosFormat: true });
        await fs.promises.utimes(destination, modifiedTime, modifiedTime);
    }
}

export async function listZipEntries(zip: ZipSource): Promise<ZipEntrySummary[]> {
    const zipFile = await openZip(zip);
    const entries: ZipEntrySummary[] = [];

    for await (const entry of zipFile.eachEntry()) {
        const entryName = entry.fileNameRaw.toString('utf8');
        const isDirectory = entryName.endsWith('/') || entryName.endsWith('\\');
        entries.push({
            entryName,
            name: isDirectory ? '' : entryName.split('/').pop()!,
            comment: entry.fileCommentRaw.toString('utf8'),
            isDirectory,
        });
    }

    return entries;
}

export async function readZipEntry(zip: ZipSource, fileName: string): Promise<Buffer> {
    const targetName = path.posix.normalize(fileName);
    const zipFile = await openZip(zip);

    for await (const entry of zipFile.eachEntry()) {
        const entryName = entry.fileNameRaw.toString('utf8');
        if (entryName !== targetName) {
            continue;
        }

        const chunks: Buffer[] = [];
        await pipeline(
            await zipFile.openReadStreamPromise(entry),
            createCrcValidator(entry.crc32, entryName),
            async (source: AsyncIterable<Buffer>) => {
                for await (const chunk of source) {
                    chunks.push(chunk);
                }
            }
        );
        return Buffer.concat(chunks);
    }

    throw new Error(`getEntry failed for: ${fileName}`);
}

function openZip(zip: ZipSource): Promise<yauzl.ZipFile> {
    if (typeof zip === 'string') {
        return yauzl.openPromise(zip, { decodeStrings: false });
    }
    return yauzl.fromBufferPromise(Buffer.from(zip), { decodeStrings: false });
}

function resolveEntryDestination(targetRoot: string, entryName: string): string {
    const destination = path.resolve(targetRoot, entryName.replace(/^\/+/, ''));
    const relative = path.relative(targetRoot, destination);
    if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
        throw new Error(`Entry ${entryName} would extract outside of expected folder`);
    }
    return destination;
}

function createCrcValidator(expectedCrc: number, entryName: string): Transform {
    let crc = 0;
    return new Transform({
        transform(chunk: Buffer, _encoding, callback) {
            crc = zlib.crc32(chunk, crc);
            callback(null, chunk);
        },
        flush(callback) {
            if (crc === expectedCrc) {
                callback();
            } else {
                callback(new Error(`CRC32 checksum failed for ${entryName}`));
            }
        }
    });
}
