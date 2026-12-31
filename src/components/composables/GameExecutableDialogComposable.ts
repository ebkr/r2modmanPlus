import { useI18n } from 'vue-i18n';
import Game from '../../model/game/Game';
import InteractionProvider from '../../providers/ror2/system/InteractionProvider';
import path from '../../providers/node/path/path';
import { getStore } from '../../providers/generic/store/StoreProvider';
import { State } from '../../store';

export function useGameExecutableDialog() {
    const { t } = useI18n();
    const store = getStore<State>();

    async function selectGameExecutable(game: Game, defaultPath?: string): Promise<string | null> {
        const files = await InteractionProvider.instance.selectFile({
            title: t('translations.pages.manager.actions.locateGameExecutable', { gameName: game.displayName }),
            filters: [{
                name: game.exeName[0]!.split('.')[0]!,
                extensions: game.exeName.map(exeName => exeName.split('.')[1]!),
            }],
            buttonLabel: t('translations.pages.manager.actions.selectExecutable'),
            ...(defaultPath === undefined ? {} : { defaultPath }),
        });
        if (files.length !== 1) {
            return null;
        }
        const fileName = path.basename(files[0]!).toLowerCase();
        if (!game.exeName.some(exeName => exeName.toLowerCase() === fileName)) {
            store.commit('openIncorrectGameDirectoryModal');
            return null;
        }
        return files[0]!;
    }

    return { selectGameExecutable };
}
