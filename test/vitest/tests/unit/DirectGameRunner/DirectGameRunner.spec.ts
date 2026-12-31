import { beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import FsProvider from '../../../../../src/providers/generic/file/FsProvider';
import GameManager from '../../../../../src/model/game/GameManager';
import ManagerSettings from '../../../../../src/r2mm/manager/ManagerSettings';
import FileUtils from '../../../../../src/utils/FileUtils';
import GameDirectoryResolverProvider from '../../../../../src/providers/ror2/game/GameDirectoryResolverProvider';
import LoggerProvider from '../../../../../src/providers/ror2/logging/LoggerProvider';
import DirectGameRunner from '../../../../../src/r2mm/launching/runners/multiplatform/DirectGameRunner';
import R2Error from '../../../../../src/model/errors/R2Error';
import { RunConfiguration } from '../../../../../src/model/run-configuration/RunConfiguration';
import { ManagerSettingsInterfaceHolder } from '../../../../../src/r2mm/manager/SettingsDexieStore';
import { providePathImplementation } from '../../../../../src/providers/node/path/path';
import { provideChildProcessImplementation } from '../../../../../src/providers/node/child_process/child_process';
import { updateEcosystemReactives } from '../../../../../src/r2mm/ecosystem/EcosystemSchema';
import InMemoryFsProvider from '../../../stubs/providers/InMemory.FsProvider';
import SettingsRedirectGameDirectoryResolver from '../../../stubs/providers/SettingsRedirectGameDirectoryResolver';
import StubLoggerProvider from '../../../stubs/providers/stub.LoggerProvider';
import { TestPathProvider } from '../../../stubs/providers/node/Node.Path.Provider';

type SpawnCall = {
    command: string;
    cwd: string;
    startedAt: number;
};

const OVERRIDE_DIRECTORY = 'TEST_OVERRIDE_DIRECTORY';

describe('DirectGameRunner', () => {

    let spawnCalls: SpawnCall[] = [];
    let spawnError: Error | null = null;

    function buildRunConfiguration(overrides: Partial<RunConfiguration>): RunConfiguration {
        const game = GameManager.defaultGame;
        return {
            id: 'test-configuration',
            gameIdentifier: game.settingsIdentifier,
            name: 'Test configuration',
            platform: game.activePlatform.storePlatform,
            launchesModded: false,
            additionalLaunchArgs: '',
            directExecutableLaunch: true,
            overrideExecutablePath: TestPathProvider.join(OVERRIDE_DIRECTORY, game.exeName[0]!),
            instanceCount: 1,
            instanceDelayMs: 0,
            ...overrides,
        };
    }

    beforeAll(async () => {
        providePathImplementation(() => TestPathProvider);

        const inMemoryFs = new InMemoryFsProvider();
        FsProvider.provide(() => inMemoryFs);
        InMemoryFsProvider.clear();

        await updateEcosystemReactives();

        const loggerImpl = new StubLoggerProvider();
        LoggerProvider.provide(() => loggerImpl);
        vi.spyOn(LoggerProvider.instance, 'Log').mockImplementation(() => {});

        GameDirectoryResolverProvider.provide(() => new SettingsRedirectGameDirectoryResolver());
        const settings = await ManagerSettings.getSingleton(GameManager.defaultGame);
        await settings.load(true);
        (ManagerSettings['CONTEXT'] as any) = ({
            global: {
                steamDirectory: 'TEST_STEAM_PATH'
            },
            gameSpecific: {
                gameDirectory: 'TEST_GAME_DIRECTORY',
                launchParameters: ''
            }
        } as ManagerSettingsInterfaceHolder);

        await FileUtils.ensureDirectory('TEST_GAME_DIRECTORY');
        await FsProvider.instance.writeFile(
            TestPathProvider.join('TEST_GAME_DIRECTORY', GameManager.defaultGame.exeName[0]!),
            'content'
        );
        await FileUtils.ensureDirectory(OVERRIDE_DIRECTORY);

        provideChildProcessImplementation(() => ({
            execSync: () => '',
            spawnSync: () => '',
            exec: async () => {},
            spawn: async (command, options) => {
                spawnCalls.push({ command, cwd: options.cwd, startedAt: Date.now() });
                if (spawnError) {
                    throw spawnError;
                }
            },
        }));
    });

    beforeEach(() => {
        spawnCalls = [];
        spawnError = null;
    });

    test('Starts a single instance from the override executable folder', async () => {
        await new DirectGameRunner().start(GameManager.defaultGame, [], buildRunConfiguration({}));
        expect(spawnCalls.length).toBe(1);
        expect(spawnCalls[0]!.cwd).toBe(OVERRIDE_DIRECTORY);
        expect(spawnCalls[0]!.command).toContain(GameManager.defaultGame.exeName[0]!);
    });

    test('Starts the configured number of instances', async () => {
        await new DirectGameRunner().start(GameManager.defaultGame, [], buildRunConfiguration({ instanceCount: 3 }));
        expect(spawnCalls.length).toBe(3);
        expect(new Set(spawnCalls.map(call => call.command)).size).toBe(1);
    });

    test('Waits for the delay between instances', async () => {
        await new DirectGameRunner().start(GameManager.defaultGame, [], buildRunConfiguration({ instanceCount: 2, instanceDelayMs: 100 }));
        expect(spawnCalls.length).toBe(2);
        expect(spawnCalls[1]!.startedAt - spawnCalls[0]!.startedAt).toBeGreaterThanOrEqual(90);
    });

    test('Starts a single instance when not launching the executable directly', async () => {
        await new DirectGameRunner().start(GameManager.defaultGame, [], buildRunConfiguration({ directExecutableLaunch: false, instanceCount: 3 }));
        expect(spawnCalls.length).toBe(1);
        expect(spawnCalls[0]!.cwd).toBe('TEST_GAME_DIRECTORY');
    });

    test('Stops starting instances after a failure', async () => {
        spawnError = new Error('Failed to start');
        const error = await new DirectGameRunner().start(GameManager.defaultGame, [], buildRunConfiguration({ instanceCount: 3, instanceDelayMs: 20 }));
        expect(error).toBeInstanceOf(R2Error);
        expect(spawnCalls.length).toBe(1);
    });

});
