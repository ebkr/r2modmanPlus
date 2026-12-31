import Profile, {ImmutableProfile} from '../model/Profile';
import R2Error from '../model/errors/R2Error';
import Game from '../model/game/Game';
import FsProvider from '../providers/generic/file/FsProvider';
import GameRunnerProvider from '../providers/generic/game/GameRunnerProvider';
import GameDirectoryResolverProvider from '../providers/ror2/game/GameDirectoryResolverProvider';
import ManagerSettings from '../r2mm/manager/ManagerSettings';
import ModLinker from '../r2mm/manager/ModLinker';
import {Platform} from '../assets/data/ecosystemTypes';
import LinuxGameDirectoryResolver from '../r2mm/manager/linux/GameDirectoryResolver';
import {LaunchType} from "../model/real_enums/launch/LaunchType";
import path from "../providers/node/path/path";
import PathResolver from "../r2mm/manager/PathResolver";
import appWindow from '../providers/node/app/app_window';
import InteractionProvider from "../providers/ror2/system/InteractionProvider";
import { TypedEventEmitter } from "./TypedEventEmitter";
import { RunConfiguration } from '@r2/model/run-configuration/RunConfiguration';
import PlatformInterceptorProvider from '@r2/providers/generic/game/platform_interceptor/PlatformInterceptorProvider';

export enum LaunchMode { VANILLA, MODDED };

export const MAX_INSTANCE_COUNT = 10;

export const OnGameLaunch = new TypedEventEmitter<{ game: Game, profile: Profile, mode: LaunchMode }>();

export const launch = async (game: Game, profile: Profile, runConfig: RunConfiguration): Promise<void> => {
    const mode = runConfig.launchesModded ? LaunchMode.MODDED : LaunchMode.VANILLA;
    // This event is used for analytics by TMM
    await OnGameLaunch.emit({ game, profile, mode });

    const platform = runConfig.directExecutableLaunch ? Platform.OTHER : runConfig.platform;

    let runner = PlatformInterceptorProvider.instance.getRunnerForPlatform(platform, game.packageLoader);

    if (!runner) {
        throw new R2Error(
            `Failed to find runner for ${game.displayName}`,
            `No game runner found for platform ${runConfig.platform} and loader ${game.packageLoader}`,
            'Update your run configuration and select a combination that is supported for the current operating system.'
        );
    }

    const error = (mode === LaunchMode.MODDED)
        ? await runner.startModded(game, profile, runConfig)
        : await runner.startVanilla(game, profile, runConfig);

    if (error instanceof R2Error) {
        throw error;
    }
};

export const getDefaultRunConfiguration = async (game: Game, mode: LaunchMode): Promise<RunConfiguration> => {
    const settings = await ManagerSettings.getSingleton(game);
    const lastSelectedPlatform = settings.getLastSelectedPlatform();
    const platform = lastSelectedPlatform
        ? Platform[lastSelectedPlatform as unknown as keyof typeof Platform]
        : game.activePlatform.storePlatform;

    if (mode === LaunchMode.MODDED) {
        return {
            id: crypto.randomUUID(),
            gameIdentifier: game.settingsIdentifier,
            name: 'Modded',
            platform,
            launchesModded: true,
            additionalLaunchArgs: '',
            directExecutableLaunch: false,
            overrideExecutablePath: null,
            instanceCount: 1,
            instanceDelayMs: 0
        };
    }
    return {
        id: crypto.randomUUID(),
        gameIdentifier: game.settingsIdentifier,
        name: 'Vanilla',
        platform,
        launchesModded: false,
        additionalLaunchArgs: '',
        directExecutableLaunch: false,
        overrideExecutablePath: null,
        instanceCount: 1,
        instanceDelayMs: 0
    };
};

export const getOverrideExecutablePath = (runConfig: RunConfiguration): string | null => {
    return runConfig.directExecutableLaunch ? runConfig.overrideExecutablePath : null;
};

export const getInstanceCount = (runConfig: RunConfiguration): number => {
    const instanceCount = runConfig.directExecutableLaunch ? Math.floor(Number(runConfig.instanceCount)) : 1;
    return Number.isFinite(instanceCount) ? Math.min(MAX_INSTANCE_COUNT, Math.max(1, instanceCount)) : 1;
};

export const getInstanceDelayMs = (runConfig: RunConfiguration): number => {
    const instanceDelayMs = Number(runConfig.instanceDelayMs);
    return Number.isFinite(instanceDelayMs) ? Math.max(0, instanceDelayMs) : 0;
};

export const linkProfileFiles = async (game: Game, profile: ImmutableProfile, runConfig?: RunConfiguration): Promise<void> => {
    const settings = await ManagerSettings.getSingleton(game);
    const overridePath = runConfig ? getOverrideExecutablePath(runConfig) : null;
    const linkPath = overridePath ? path.dirname(overridePath) : undefined;

    const newLinkedFiles = await ModLinker.link(profile, game, linkPath);
    if (newLinkedFiles instanceof R2Error) {
        throw newLinkedFiles;
    }

    await settings.setLinkedFiles(newLinkedFiles);
};

/**
 * Non-fatal wrapper around linkProfileFiles.
 * Syncs mod loader root files from the profile to the game directory.
 * Failures are logged but do not propagate, so callers such as install/update flows
 * won't fail if the game directory is not configured or the files are locked by a running game.
 */
export const syncProfileRootFiles = async (game: Game, profile: ImmutableProfile): Promise<void> => {
    try {
        await linkProfileFiles(game, profile);
    } catch (e) {
        console.warn('Failed to sync root mod files to game directory:', e);
    }
};

export const ensureLaunchDirectory = async (game: Game, runConfig: RunConfiguration): Promise<void> => {
    const overridePath = getOverrideExecutablePath(runConfig);
    if (overridePath) {
        if (!(await FsProvider.instance.exists(overridePath))) {
            throw new R2Error(
                `Failed to start ${game.displayName}`,
                `The executable override path does not exist: ${overridePath}`,
                'Update the run configuration and select a valid game executable.'
            );
        }
        return;
    }

    await setGameDirIfUnset(game);
    await throwIfNoGameDir(game);
};

export const setGameDirIfUnset = async (game: Game): Promise<void> => {
    const settings = await ManagerSettings.getSingleton(game);
    const currentDir = settings.getContext().gameSpecific.gameDirectory;

    if (currentDir === null) {
        const dir = await GameDirectoryResolverProvider.instance.getDirectory(game);
        if (dir instanceof R2Error) {
            throw dir;
        }

        await settings.setGameDirectory(dir);
    }
};

export const throwIfNoGameDir = async (game: Game): Promise<void> => {
    const error = new R2Error(
        `Failed to start ${game.displayName}`,
        `The ${game.displayName} folder does not exist`,
        `Set the ${game.displayName} folder in the Settings screen`
    );

    const resolverGameDir = await GameDirectoryResolverProvider.instance.getDirectory(game);
    if (resolverGameDir instanceof R2Error) {
        throw error;
    }

    const settings = await ManagerSettings.getSingleton(game);
    const ctcGameDir = settings.getContext().gameSpecific.gameDirectory!;
    const ctxGameDirExists = await FsProvider.instance.exists(ctcGameDir);

    if (!ctxGameDirExists) {
        throw error;
    }
};

export async function isProtonRequired(activeGame: Game) {
    if (appWindow.getPlatform() !== 'linux') {
        return false;
    }
    return [Platform.STEAM, Platform.STEAM_DIRECT].includes(activeGame.activePlatform.storePlatform)
        ? await (GameDirectoryResolverProvider.instance as LinuxGameDirectoryResolver).isProtonGame(activeGame)
        : false;
}

export async function getDeterminedLaunchType(game: Game, launchType: LaunchType): Promise<LaunchType> {
    if (launchType !== LaunchType.AUTO) {
        return launchType;
    }
    if (await isProtonRequired(game)) {
        return LaunchType.PROTON;
    }
    return LaunchType.NATIVE;
}

export async function isManagerRunningOnFlatpak(): Promise<boolean> {
    const env = await InteractionProvider.instance.getEnvironmentVariables();
    return !!env.FLATPAK_ID;
}

export async function getProvidedWrapperArguments(game: Game): Promise<string> {
    return Promise.resolve()
        .then(async () => await (GameDirectoryResolverProvider.instance as LinuxGameDirectoryResolver).getLaunchArgs(game))
        .then(launchArgs => {
            if (typeof launchArgs !== 'string') {
                throw launchArgs;
            }
            return launchArgs.replaceAll('\\"', '"');
        });
}

/**
 * Returns true if any wrapper script is set. The wrapper does not need to be valid.
 * @param game - The game to check for the set launch arguments
 */
export async function areAnyWrapperArgumentsProvided(game: Game): Promise<boolean> {
    // We don't care about the paths here
    // We can assume that if a wrapper is provided then it's pointing to an existing install (old or new)
    const flatpakWrapper = 'web_start_wrapper.sh';
    const linuxWrapper = 'linux_wrapper.sh';
    return getProvidedWrapperArguments(game)
        .then(launchArgs => (launchArgs.includes(linuxWrapper) || launchArgs.includes(flatpakWrapper)))
        .catch(() => false);
}

export async function areWrapperArgumentsProvided(game: Game): Promise<boolean> {
    const isFlatpak = await isManagerRunningOnFlatpak();
    const flatpakWrapper = path.join(PathResolver.MOD_ROOT, 'web_start_wrapper.sh');
    const linuxWrapper = path.join(PathResolver.MOD_ROOT, 'linux_wrapper.sh');
    const appropriateWrapper = isFlatpak ? flatpakWrapper : linuxWrapper;
    return getProvidedWrapperArguments(game)
        .then(launchArgs => launchArgs.includes(appropriateWrapper))
        .catch(() => false);
}

export async function getWrapperLaunchArgs(): Promise<string> {
    return `"${path.join(PathResolver.MOD_ROOT, appWindow.getPlatform() === 'darwin' ? 'macos_proxy' : 'linux_wrapper.sh')}" %command%`;
}
