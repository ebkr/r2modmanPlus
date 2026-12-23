import * as path from 'path';
import {describe, beforeEach, test, expect} from 'vitest';
import FsProvider from '../../../../src/providers/generic/file/FsProvider';
import InMemoryFsProvider from '../../stubs/providers/InMemory.FsProvider';
import { providePathImplementation } from '../../../../src/providers/node/path/path';
import { TestPathProvider } from '../../stubs/providers/node/Node.Path.Provider';
import { buildConfigurationFileFromPath, saveConfigurationFile } from '../../../../src/utils/ConfigUtils';

describe("ConfigUtils", () => {

    const configPath = path.join("Config", "plugin.cfg");

    beforeEach(async () => {
        providePathImplementation(() => TestPathProvider);
        FsProvider.provide(() => new InMemoryFsProvider());
        InMemoryFsProvider.clear();
        await FsProvider.instance.mkdirs("Config");
    });

    test("Keeps entries declared before the first section", async () => {
        await FsProvider.instance.writeFile(configPath, "RootKey = 1\n\n[Section]\nKey = 2\n");

        const configurationFile = await buildConfigurationFileFromPath(configPath);

        expect(configurationFile.sections.map(section => section.sectionName)).toStrictEqual(["", "Section"]);
        expect(configurationFile.sections[0]!.entries.map(entry => entry.entryName)).toStrictEqual(["RootKey"]);
    });

    test("Saving does not drop entries declared before the first section", async () => {
        await FsProvider.instance.writeFile(configPath, "RootKey = 1\n\n[Section]\nKey = 2\n");

        await saveConfigurationFile(await buildConfigurationFileFromPath(configPath));
        const saved = (await FsProvider.instance.readFile(configPath)).toString();

        expect(saved).toStrictEqual("RootKey = 1\n\n[Section]\n\nKey = 2\n\n");
    });

    test("Omits the root section when it has no entries", async () => {
        await FsProvider.instance.writeFile(configPath, "## Settings file\n\n[Section]\nKey = 2\n");

        const configurationFile = await buildConfigurationFileFromPath(configPath);

        expect(configurationFile.sections.map(section => section.sectionName)).toStrictEqual(["Section"]);
    });
});
