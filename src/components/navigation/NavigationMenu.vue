<template>
    <div class="full-height">
        <aside class="menu">
            <div id="menu__top">
                <p class="menu-label">{{ activeGame.displayName }}</p>
                <div class="launch-control">
                    <div class="launch-split">
                        <button class="launch-split__start" @click="launchGame(launchMode)">
                            <i class="fas fa-play fa-fw" />
                            <span v-if="selectedRunConfiguration" class="run-configuration-name">
                                {{ selectedRunConfiguration.name }}
                            </span>
                            <span v-else>
                                {{ selectedMode === LaunchMode.MODDED
                                    ? t('translations.pages.manager.navigation.gameActions.startModded')
                                    : t('translations.pages.manager.navigation.gameActions.startVanilla') }}
                            </span>
                        </button>
                        <ActivityDropdown trigger="click" placement="bottom-end">
                            <template #default="{ shown }">
                                <button class="launch-split__mode">
                                    <p>
                                        <i :class="['fas', shown ? 'fa-caret-up' : 'fa-caret-down']" />
                                    </p>
                                </button>
                            </template>
                            <template #popper>
                                <ul class="menu-list">
                                    <li v-if="selectedRunConfiguration || selectedMode === LaunchMode.VANILLA">
                                        <a v-close-popper @click="selectLaunchMode(LaunchMode.MODDED)">
                                            <i class="fas fa-play fa-fw" />
                                            {{ t('translations.pages.manager.navigation.gameActions.startModded') }}
                                        </a>
                                    </li>
                                    <li v-if="selectedRunConfiguration || selectedMode === LaunchMode.MODDED">
                                        <a v-close-popper @click="selectLaunchMode(LaunchMode.VANILLA)">
                                            <i class="fas fa-play fa-fw" />
                                            {{ t('translations.pages.manager.navigation.gameActions.startVanilla') }}
                                        </a>
                                    </li>
                                    <template v-if="unselectedRunConfigurations.length > 0">
                                        <hr class="menu-divider"/>
                                        <li v-for="config in unselectedRunConfigurations" :key="config.id">
                                            <a v-close-popper class="run-configuration-name" @click="selectedRunConfigurationId = config.id">
                                                <i class="far fa-play-circle" />
                                                {{ config.name }}
                                            </a>
                                        </li>
                                    </template>
                                    <hr class="menu-divider"/>
                                    <li>
                                        <a v-close-popper class="sub-action" @click="openRunConfigurationModal">
                                            <i class="fas fa-bars fa-fw" />
                                            {{ t('translations.pages.manager.navigation.gameActions.runConfigurations') }}
                                        </a>
                                    </li>
                                </ul>
                            </template>
                        </ActivityDropdown>
                    </div>
                </div>
                <hr/>
                <p class="menu-label">{{ t('translations.pages.manager.navigation.modsActions.label') }}</p>
                <div>
                    <ul class="menu-list">
                        <li>
                            <router-link :to="{name: 'manager.installed'}" class="tagged-link">
                                <i class="fas fa-folder tagged-link__icon icon--margin-right" />
                                <span class="tagged-link__content">{{ t('translations.pages.manager.navigation.modsActions.installed') }}</span>
                                <span :class="getTagLinkClasses(['manager.installed', 'manager'])">{{localModCount}}</span>
                            </router-link>
                        </li>
                        <li>
                            <router-link :to="{name: 'manager.online'}"
                                         :class="['tagged-link', {'is-active': router.currentRoute.value.name === 'downloads'}]">
                                <i class="fas fa-globe tagged-link__icon icon--margin-right" />
                                <span class="tagged-link__content">{{ t('translations.pages.manager.navigation.modsActions.online') }}</span>

                                <router-link :to="{name: 'downloads'}" class="margin-right--half-width">
                                    <i class="tag fas fa-download is-primary" />
                                </router-link>
                                <span :class="getTagLinkClasses(['manager.online', 'downloads'])">{{filteredModCount}}</span>
                            </router-link>
                        </li>
                    </ul>
                </div>
                <hr/>
                <p class='menu-label'>{{ t('translations.pages.manager.navigation.otherActions.label') }}</p>
                <ul class='menu-list'>
                    <li>
                        <router-link :to="{name: 'config-editor'}">
                            <i class="fas fa-edit icon--margin-right" />
                            {{ t('translations.pages.manager.navigation.otherActions.configEditor') }}
                        </router-link>
                    </li>
                    <li>
                        <router-link :to="{name: 'manager.settings'}">
                            <i class="fas fa-cog icon--margin-right" />
                            {{ t('translations.pages.manager.navigation.otherActions.settings') }}
                        </router-link>
                    </li>
                    <li>
                        <router-link :to="{name: 'help'}">
                            <i class="fas fa-question-circle icon--margin-right" />
                            {{ t('translations.pages.manager.navigation.otherActions.help') }}
                        </router-link>
                    </li>
                </ul>
                <slot></slot>
            </div>
        </aside>
    </div>
</template>

<script lang="ts" setup>

import R2Error from '../../model/errors/R2Error';
import Game from '../../model/game/Game';
import Profile from '../../model/Profile';
import {
    LaunchMode,
    ensureLaunchDirectory,
    getDefaultRunConfiguration,
    launch,
    linkProfileFiles
 } from '../../utils/LaunchUtils';
import { ref, computed } from 'vue';
import { getStore } from '../../providers/generic/store/StoreProvider';
import { State } from '../../store';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import ActivityDropdown from '../v2/ActivityDropdown.vue';
import { useModFiltersComposable } from '../composables/ModFiltersComposable';
import { RunConfigurationModalOpen } from '../modals/run-configuration/RunConfigurationRefs';
import { useRunConfigurations } from '../composables/RunConfigurationComposable';
import ProviderUtils from '../../providers/generic/ProviderUtils';

const store = getStore<State>();
const router = useRouter();
const { filteredModCount } = useModFiltersComposable();
const { t } = useI18n();
const { runConfigurations } = useRunConfigurations();

const selectedMode = ref<LaunchMode>(LaunchMode.MODDED);
const selectedRunConfigurationId = ref<string | null>(null);

const selectedRunConfiguration = computed(() => {
    return runConfigurations.value.find(config => config.id === selectedRunConfigurationId.value);
});
const unselectedRunConfigurations = computed(() => {
    return runConfigurations.value.filter(config => config !== selectedRunConfiguration.value);
});
const launchMode = computed<LaunchMode>(() => {
    if (selectedRunConfiguration.value === undefined) {
        return selectedMode.value;
    }
    return selectedRunConfiguration.value.launchesModded ? LaunchMode.MODDED : LaunchMode.VANILLA;
});

const activeGame = computed<Game>(() => store.state.activeGame);
const profile = computed<Profile>(() => store.getters['profile/activeProfile']);
const localModCount = computed<number>(() => store.state.profile.modList.length);

function getTagLinkClasses(routeNames: string[]) {
    const base = ["tag", "tagged-link__tag"];
    return router && router.currentRoute.value && routeNames.includes(router.currentRoute.value.name as string || "") ? [...base, "is-link"] : [...base, "is-inactive-link"];
}

async function launchGame(mode: LaunchMode) {
    try {
        let runConfig = selectedRunConfiguration.value;
        if (runConfig === undefined) {
            runConfig = await getDefaultRunConfiguration(activeGame.value, mode);
        }

        await ProviderUtils.applyGamePlatform(activeGame.value, runConfig.platform);
        await store.dispatch('setActiveGame', activeGame.value);

        await ensureLaunchDirectory(activeGame.value, runConfig);

        if (runConfig.launchesModded) {
            await linkProfileFiles(activeGame.value, profile.value.asImmutableProfile(), runConfig);
        }

        store.commit("openGameRunningModal");
        await launch(activeGame.value, profile.value, runConfig);
    } catch (error) {
        store.commit("closeGameRunningModal");
        store.commit("error/handleError", R2Error.fromThrownValue(error));
    }
}

function selectLaunchMode(mode: LaunchMode) {
    selectedMode.value = mode;
    selectedRunConfigurationId.value = null;
}

function openRunConfigurationModal() {
    RunConfigurationModalOpen.value = true;
}

</script>

<style lang="scss" scoped>

hr {
    background-color: var(--nav-hr-background-color);
    margin: 1rem 0;
}

.launch-control {
    padding: 0.25rem 0 0;
}

.launch-split {
    display: flex;
    border-radius: 6px;
    overflow: hidden;
    width: 100%;
}

.launch-split :deep(.v-popper) {
    display: flex;
}

.launch-split__start {
    flex: 1;
    background-color: var(--scheme-primary, #3273dc);
    color: white;
    border: none;
    padding: 0.55em 1em;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.15s ease;
    display: flex;
    text-align: left;
    place-items: center;

    &:hover { filter: brightness(1.12); }
    &:active { filter: brightness(0.9); }

    & > * {
        flex: 1;
    }

    & > i {
        flex: 0;
        margin-right: 0.5rem;
    }
}

.launch-split__mode {
    background-color: var(--scheme-primary, #3273dc);
    color: white;
    border: none;
    padding: 0.55em 0.75em;
    font-size: 0.95rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.4em;
    white-space: nowrap;
    transition: filter 0.15s ease;
    margin-left: 2px;

    &:hover { filter: brightness(1.12); }
    &:active { filter: brightness(0.9); }
}

.menu-list a a {
    padding: 0;
}

.menu {
    display: flex;
    flex-direction: column;
    padding-right: 1rem;
    height: 100%;

    & > * {
        flex: 1;
    }

    &__top {
        flex: 1;
    }

    &__bottom {
        flex: 0;
        padding-top: 1rem;
    }
}

#profile-switcher {
    display: flex;
    padding: 0.5rem;
    gap: 1rem;
    align-items: center;
    cursor: pointer;
    border-radius: 5px;

    &:hover {
        background-color: var(--menu-item-hover-background-color, #e9eaed);
    }

    * {
        flex: 1;
    }

    img {
        height: 3rem;
        flex: 0;
    }
}

.run-configuration-name {
    max-width: 12rem;
    overflow-wrap: anywhere;
}

.sub-action {
    font-size: 0.8rem;
    opacity: 0.8;
    color: var(--v2-text-secondary);
}

.tagged-link__content {
    padding-right: 0.75rem;
}

.profile-select {
    padding: 0.2rem 0.1rem;
    width: 100px;
}

.menu-divider {
    margin: 0.25rem 0.2rem;
}

</style>
