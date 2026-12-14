import GameInstructionGenerator from '../GameInstructionGenerator';
import {GameInstruction} from '../../GameInstructions';
import Game from '../../../../../model/game/Game';
import Profile from '../../../../../model/Profile';
import FsProvider from '../../../../../providers/generic/file/FsProvider';
import appWindow from '../../../../../providers/node/app/app_window';
import path from '../../../../../providers/node/path/path';

export default class ShimloaderGameInstructions extends GameInstructionGenerator {

    public async generate(game: Game, profile: Profile): Promise<GameInstruction> {
        const isProton = appWindow.getPlatform() === 'linux';

        // The shim resolves these paths inside Wine, so under Proton they need the Z: drive prefix.
        let profilePath = profile.getProfilePath();
        if (isProton) {
            profilePath = `Z:${await FsProvider.instance.realpath(profilePath)}`;
        }

        const luaDir = path.join(profilePath, "shimloader", "mod");
        const pakDir = path.join(profilePath, "shimloader", "pak");
        const cfgDir = path.join(profilePath, "shimloader", "cfg");
        const overlayDir = path.join(profilePath, "shimloader", "overlay");

        return {
            moddedParameterList: [
                '--mod-dir', luaDir,
                '--pak-dir', pakDir,
                '--cfg-dir', cfgDir,
                '--overlay-dir', overlayDir
            ],
            vanillaParameterList: []
        }
    }
}
