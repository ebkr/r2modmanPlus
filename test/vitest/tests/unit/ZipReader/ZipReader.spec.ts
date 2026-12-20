import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import AdmZip from 'adm-zip';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { extractZip, listZipEntries, readZipEntry } from '../../../../../src-electron/ipc/zip-reader';

let workDir: string;
let zipPath: string;
let outputDir: string;

function writeZip(entries: Record<string, string>) {
    const zip = new AdmZip();
    for (const [name, content] of Object.entries(entries)) {
        zip.addFile(name, Buffer.from(content));
    }
    zip.writeZip(zipPath);
}

beforeEach(() => {
    workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2mm-zip-reader-'));
    zipPath = path.join(workDir, 'archive.zip');
    outputDir = path.join(workDir, 'output');
});

afterEach(() => {
    fs.rmSync(workDir, { recursive: true, force: true });
});

describe('listZipEntries', () => {
    it('lists files and folders', async () => {
        writeZip({
            'manifest.json': '{}',
            'config/': '',
            'plugins/mod.dll': 'dll',
        });

        const entries = await listZipEntries(zipPath);

        expect(entries.map(entry => [entry.entryName, entry.isDirectory]).sort()).toEqual([
            ['config/', true],
            ['manifest.json', false],
            ['plugins/mod.dll', false],
        ]);
    });

    it('rejects files that are not zip archives', async () => {
        fs.writeFileSync(zipPath, 'this is not a zip archive');

        await expect(listZipEntries(zipPath)).rejects.toThrow();
    });
});

describe('readZipEntry', () => {
    it('reads the content of an entry', async () => {
        writeZip({
            'manifest.json': '{"name":"Test"}',
            'plugins/mod.dll': 'dll',
        });

        expect((await readZipEntry(zipPath, 'manifest.json')).toString('utf8')).toBe('{"name":"Test"}');
    });

    it('rejects when the entry does not exist', async () => {
        writeZip({ 'manifest.json': '{}' });

        await expect(readZipEntry(zipPath, 'missing.json')).rejects.toThrow();
    });
});

describe('extractZip', () => {
    it('extracts files into nested folders', async () => {
        writeZip({
            'manifest.json': '{"name":"Test"}',
            'plugins/sub/mod.dll': 'dll',
        });

        await extractZip(zipPath, outputDir);

        expect(fs.readFileSync(path.join(outputDir, 'manifest.json'), 'utf8')).toBe('{"name":"Test"}');
        expect(fs.readFileSync(path.join(outputDir, 'plugins', 'sub', 'mod.dll'), 'utf8')).toBe('dll');
    });

    it('creates empty folders', async () => {
        writeZip({ 'config/': '' });

        await extractZip(zipPath, outputDir);

        expect(fs.statSync(path.join(outputDir, 'config')).isDirectory()).toBe(true);
    });

    it('overwrites existing files', async () => {
        fs.mkdirSync(outputDir);
        fs.writeFileSync(path.join(outputDir, 'file.txt'), 'old content');
        writeZip({ 'file.txt': 'new' });

        await extractZip(zipPath, outputDir);

        expect(fs.readFileSync(path.join(outputDir, 'file.txt'), 'utf8')).toBe('new');
    });

    it('rejects files that are not zip archives', async () => {
        fs.writeFileSync(zipPath, 'this is not a zip archive');

        await expect(extractZip(zipPath, outputDir)).rejects.toThrow();
    });
});
