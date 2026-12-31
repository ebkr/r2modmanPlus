import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import Game from '../../model/game/Game';
import { RunConfiguration } from '../../model/run-configuration/RunConfiguration';
import { getStore } from '../../providers/generic/store/StoreProvider';
import { State } from '../../store';

const STORAGE_KEY = "run-configurations";

const allRunConfigurations = ref<RunConfiguration[]>(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));

function persist(configurations: RunConfiguration[]) {
    allRunConfigurations.value = configurations;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(configurations));
}

export function useRunConfigurations() {
    const store = getStore<State>();
    const { t } = useI18n();

    const activeGame = computed<Game>(() => store.state.activeGame);

    const runConfigurations = computed(() => allRunConfigurations.value.filter(
        configuration => configuration.gameIdentifier === activeGame.value.settingsIdentifier
    ));

    function createRunConfiguration(): RunConfiguration {
        return {
            id: crypto.randomUUID(),
            gameIdentifier: activeGame.value.settingsIdentifier,
            name: t('translations.modals.runConfiguration.defaultName'),
            platform: activeGame.value.activePlatform.storePlatform,
            launchesModded: true,
            additionalLaunchArgs: "",
            directExecutableLaunch: false,
            overrideExecutablePath: null,
            instanceCount: 1,
            instanceDelayMs: 0,
        };
    }

    function saveRunConfiguration(configuration: RunConfiguration) {
        const configurations = allRunConfigurations.value;
        const index = configurations.findIndex(existing => existing.id === configuration.id);
        if (index === -1) {
            configurations.push(configuration);
        } else {
            configurations[index] = configuration;
        }
        persist(configurations);
    }

    function deleteRunConfiguration(id: string) {
        persist(allRunConfigurations.value.filter(existing => existing.id !== id));
    }

    return {
        runConfigurations,
        createRunConfiguration,
        saveRunConfiguration,
        deleteRunConfiguration,
    };
}
