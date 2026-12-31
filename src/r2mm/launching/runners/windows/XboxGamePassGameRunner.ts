import GameRunnerProvider from '../../../../providers/generic/game/GameRunnerProvider';
import Game from '../../../../model/game/Game';
import R2Error from '../../../../model/errors/R2Error';
import Profile from '../../../../model/Profile';
import ManagerSettings from '../../../manager/ManagerSettings';
import LoggerProvider, { LogSeverity } from '../../../../providers/ror2/logging/LoggerProvider';
import ChildProcess from '../../../../providers/node/child_process/child_process';
import GameInstructions from '../../instructions/GameInstructions';
import GameInstructionParser from '../../instructions/GameInstructionParser';
import GameDirectoryResolverProvider from '../../../../providers/ror2/game/GameDirectoryResolverProvider';
import FsProvider from '../../../../providers/generic/file/FsProvider';
import path from '../../../../providers/node/path/path';
import { RunConfiguration } from '@r2/model/run-configuration/RunConfiguration';

export default class XboxGamePassGameRunner extends GameRunnerProvider {

    public async getGameArguments(game: Game, profile: Profile): Promise<string[] | R2Error> {
        const instructions = await GameInstructions.getInstructionsForGame(game, profile);
        return await GameInstructionParser.parseList(instructions.moddedParameterList, game, profile);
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
        return new Promise(async (resolve, reject) => {
            const settings = await ManagerSettings.getSingleton(game);
            let gameDir = await GameDirectoryResolverProvider.instance.getDirectory(game);
            if (gameDir instanceof R2Error) {
                return resolve(gameDir);
            }

            gameDir = await FsProvider.instance.realpath(gameDir);
            const gameExecutable = (await FsProvider.instance.readdir(gameDir))
                .find((x: string) => "gamelaunchhelper.exe" === x);

            // Use the full path because Windows may not search the working directory for executables
            const gameExecutablePath = gameExecutable === undefined ? gameExecutable : path.join(gameDir, gameExecutable);
            const mappedArgs = args.map(value => `"${value}"`).join(' ');
            const additionalArgs = [runConfig.additionalLaunchArgs, settings.getContext().gameSpecific.launchParameters]
                .filter(Boolean)
                .join(' ');

            LoggerProvider.instance.Log(LogSeverity.INFO, `Running command: ${gameExecutablePath} ${mappedArgs} ${additionalArgs}`);

            ChildProcess.exec(`"${gameExecutablePath}" ${mappedArgs} ${additionalArgs}`, {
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
