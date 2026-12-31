import GameRunnerProvider from '../../../../providers/generic/game/GameRunnerProvider';
import Game from '../../../../model/game/Game';
import R2Error from '../../../../model/errors/R2Error';
import Profile from '../../../../model/Profile';
import GameInstructions from '../../instructions/GameInstructions';
import GameInstructionParser from '../../instructions/GameInstructionParser';
import ManagerSettings from '../../../manager/ManagerSettings';
import GameDirectoryResolverProvider from '../../../../providers/ror2/game/GameDirectoryResolverProvider';
import FsProvider from '../../../../providers/generic/file/FsProvider';
import LoggerProvider, { LogSeverity } from '../../../../providers/ror2/logging/LoggerProvider';
import ChildProcess from '../../../../providers/node/child_process/child_process';
import path from '../../../../providers/node/path/path';
import { getInstanceCount, getInstanceDelayMs, getOverrideExecutablePath } from '../../../../utils/LaunchUtils';
import { sleep } from '../../../../utils/Common';
import { RunConfiguration } from '@r2/model/run-configuration/RunConfiguration';

export default class DirectGameRunner extends GameRunnerProvider {

    public async getGameArguments(game: Game, profile: Profile): Promise<string[] | R2Error> {
        const instructions = await GameInstructions.getInstructionsForGame(game, profile);
        return await GameInstructionParser.parseList(instructions.moddedParameterList!, game, profile);
    }

    public async startModded(game: Game, profile: Profile, runConfig: RunConfiguration): Promise<void | R2Error> {
        const args = await this.getGameArguments(game, profile);
        if (args instanceof R2Error) {
            return args
        }
        return this.start(game, args, runConfig);
    }

    public async startVanilla(game: Game, profile: Profile, runConfig: RunConfiguration): Promise<void | R2Error> {
        const instructions = await GameInstructions.getInstructionsForGame(game, profile);
        return this.start(game, instructions.vanillaParameterList, runConfig);
    }

    async start(game: Game, args: string[], runConfig: RunConfiguration): Promise<void | R2Error> {
        const settings = await ManagerSettings.getSingleton(game);

        const overridePath = getOverrideExecutablePath(runConfig);

        let gameDir = overridePath
            ? path.dirname(overridePath)
            : await GameDirectoryResolverProvider.instance.getDirectory(game);
        if (gameDir instanceof R2Error) {
            return gameDir;
        }

        gameDir = await FsProvider.instance.realpath(gameDir);

        const gameExecutable = overridePath
            ? path.basename(overridePath)
            : (await FsProvider.instance.readdir(gameDir))
                .filter((x: string) => game.exeName.includes(x))[0];

        const mappedArgs = args.map(value => `"${value}"`).join(' ');
        const additionalArgs = [runConfig.additionalLaunchArgs, settings.getContext().gameSpecific.launchParameters]
            .filter(Boolean)
            .join(' ');

        LoggerProvider.instance.Log(LogSeverity.INFO, `Running command: ${gameDir}/${gameExecutable} ${mappedArgs} ${additionalArgs}`);

        const command = `"${gameExecutable}" ${mappedArgs} ${additionalArgs}`;
        const instanceCount = getInstanceCount(runConfig);
        const instanceDelayMs = getInstanceDelayMs(runConfig);

        const instances: Promise<void>[] = [];
        let hasFailed = false;
        for (let instance = 0; instance < instanceCount && !hasFailed; instance++) {
            if (instance > 0 && instanceDelayMs > 0) {
                await sleep(instanceDelayMs);
                if (hasFailed) {
                    break;
                }
            }
            const running = this.runInstance(command, gameDir);
            running.catch(() => {
                hasFailed = true;
            });
            instances.push(running);
        }
        await Promise.all(instances);
    }

    private runInstance(command: string, gameDir: string): Promise<void> {
        return new Promise((resolve, reject) => {
            ChildProcess.exec(command, {
                cwd: gameDir,
                windowsHide: false,
            }, (err => {
                if (err !== null) {
                    LoggerProvider.instance.Log(LogSeverity.ACTION_STOPPED, 'Error was thrown whilst starting modded');
                    LoggerProvider.instance.Log(LogSeverity.ERROR, err.message);
                    const r2err = new R2Error('Error starting the game', err.message, 'Ensure that the game folder has been set correctly in the settings');
                    return reject(r2err);
                }
                return resolve();
            }));
        });
    }
}
