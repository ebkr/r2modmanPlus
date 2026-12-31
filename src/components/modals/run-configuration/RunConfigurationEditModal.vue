<script setup lang="ts">
import { computed, ref } from 'vue';
import ModalCard from '../../ModalCard.vue';
import Game from '../../../model/game/Game';
import { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';
import { MAX_INSTANCE_COUNT } from '../../../utils/LaunchUtils';
import EnumResolver from '../../../model/enums/_EnumResolver';
import { Platform } from '../../../model/schema/ThunderstoreSchema';
import { getStore } from '../../../providers/generic/store/StoreProvider';
import { useGameExecutableDialog } from '../../composables/GameExecutableDialogComposable';
import { State } from '../../../store';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const { selectGameExecutable } = useGameExecutableDialog();

const props = defineProps<{
    configuration: RunConfiguration;
}>();

const emits = defineEmits<{
    (e: 'save', configuration: RunConfiguration): void;
    (e: 'cancel'): void;
}>();

const store = getStore<State>();

const activeGame = computed<Game>(() => store.state.activeGame);
const draft = ref<RunConfiguration>({ ...props.configuration });
const supportsAdditionalLaunchArgs = computed<boolean>(() =>
    draft.value.directExecutableLaunch || draft.value.platform !== Platform.EPIC_GAMES_STORE
);
const launchesMultipleInstances = computed<boolean>(() =>
    draft.value.directExecutableLaunch && draft.value.instanceCount > 1
);
const isValid = computed<boolean>(() => {
    if (draft.value.name.length === 0) {
        return false;
    }
    if (!draft.value.directExecutableLaunch) {
        return true;
    }
    const { instanceCount, instanceDelayMs } = draft.value;
    if (!Number.isInteger(instanceCount) || instanceCount < 1 || instanceCount > MAX_INSTANCE_COUNT) {
        return false;
    }
    return !launchesMultipleInstances.value || (Number.isInteger(instanceDelayMs) && instanceDelayMs >= 0);
});

function getPlatformKey(platform: Platform) {
    return EnumResolver.from(Platform, platform);
}

async function browseForExecutable() {
    const executablePath = await selectGameExecutable(activeGame.value);
    if (executablePath !== null) {
        draft.value.overrideExecutablePath = executablePath;
    }
}
</script>

<template>
    <ModalCard
        id="run-configuration-edit-modal"
        :is-active="true"
        :can-close="true"
        @close-modal="emits('cancel')"
    >
        <template v-slot:header>
            <h2 class="modal-title">{{ t('translations.modals.runConfiguration.edit.title') }}</h2>
        </template>
        <template v-slot:body>
            <div class="input-group margin-bottom">
                <label for="run-configuration-name">{{ t('translations.modals.runConfiguration.edit.form.name') }}</label>
                <input
                    v-model.trim="draft.name"
                    id="run-configuration-name"
                    class="input"
                    type="text"
                    autocomplete="off"
                />
            </div>
            <div class="input-group margin-bottom">
                <label for="run-configuration-platform">{{ t('translations.modals.runConfiguration.edit.form.platform') }}</label>
                <select
                    v-model="draft.platform"
                    id="run-configuration-platform"
                    class="select select--full"
                >
                    <option
                        v-for="{ storePlatform } in activeGame.storePlatformMetadata"
                        :key="`run-configuration-platform--${storePlatform}`"
                        :value="storePlatform"
                    >
                        {{ t(`translations.platforms.${getPlatformKey(storePlatform)}`) }}
                    </option>
                </select>
            </div>
            <div class="margin-bottom" role="radiogroup" aria-labelledby="run-configuration-launch-mode-label">
                <div class="input-group">
                    <label id="run-configuration-launch-mode-label">{{ t('translations.modals.runConfiguration.edit.form.basedOn') }}</label>
                </div>
                <div>
                    <input
                        v-model="draft.launchesModded"
                        id="run-configuration-launch-mode-modded"
                        type="radio"
                        name="run-configuration-launch-mode"
                        :value="true"
                    />
                    <label for="run-configuration-launch-mode-modded"><span class="margin-right margin-right--half-width"/>
                        {{ t('translations.pages.manager.navigation.gameActions.startModded') }}
                    </label>
                </div>
                <div>
                    <input
                        v-model="draft.launchesModded"
                        id="run-configuration-launch-mode-vanilla"
                        type="radio"
                        name="run-configuration-launch-mode"
                        :value="false"
                    />
                    <label for="run-configuration-launch-mode-vanilla"><span class="margin-right margin-right--half-width"/>
                        {{ t('translations.pages.manager.navigation.gameActions.startVanilla') }}
                    </label>
                </div>
            </div>
            <div v-if="supportsAdditionalLaunchArgs" class="input-group margin-bottom">
                <label for="run-configuration-launch-args">{{ t('translations.modals.runConfiguration.edit.form.additionalLaunchArgs') }}</label>
                <input
                    v-model.trim="draft.additionalLaunchArgs"
                    id="run-configuration-launch-args"
                    class="input"
                    type="text"
                    autocomplete="off"
                />
            </div>
            <div class="field">
                <input
                    v-model="draft.directExecutableLaunch"
                    id="run-configuration-direct-launch"
                    type="checkbox"
                    :class="['switch', { 'is-info': draft.directExecutableLaunch }]"
                />
                <label for="run-configuration-direct-launch">{{ t('translations.modals.runConfiguration.edit.form.directExecutableLaunch') }}</label>
            </div>
            <div v-if="draft.directExecutableLaunch" class="input-group margin-bottom">
                <label for="run-configuration-executable-path">{{ t('translations.modals.runConfiguration.edit.form.executablePathOverride') }}</label>
                <div class="path-row">
                    <input
                        id="run-configuration-executable-path"
                        class="input path-row__input"
                        type="text"
                        :value="draft.overrideExecutablePath || t('translations.pages.settings.actions.notSet')"
                        readonly
                    />
                    <button class="button" @click="browseForExecutable">{{ t('translations.pages.settings.actions.browse') }}</button>
                    <button class="button" :disabled="!draft.overrideExecutablePath" @click="draft.overrideExecutablePath = null">{{ t('translations.modals.runConfiguration.edit.actions.clear') }}</button>
                </div>
            </div>
            <div v-if="draft.directExecutableLaunch" class="input-group">
                <label for="run-configuration-instance-count">{{ t('translations.modals.runConfiguration.edit.form.instanceCount') }}</label>
                <input
                    v-model.number="draft.instanceCount"
                    id="run-configuration-instance-count"
                    class="input"
                    type="number"
                    min="1"
                    :max="MAX_INSTANCE_COUNT"
                    step="1"
                />
            </div>
            <div v-if="launchesMultipleInstances" class="input-group margin-top">
                <label for="run-configuration-instance-delay">{{ t('translations.modals.runConfiguration.edit.form.instanceDelay') }}</label>
                <input
                    v-model.number="draft.instanceDelayMs"
                    id="run-configuration-instance-delay"
                    class="input"
                    type="number"
                    min="0"
                    step="100"
                />
            </div>
        </template>
        <template v-slot:footer>
            <button
                id="run-configuration-edit-modal-save-button"
                class="button is-info"
                :disabled="!isValid"
                @click="emits('save', draft)"
            >
                {{ t('translations.pages.configEditor.editConfig.actions.save') }}
            </button>
            <button
                id="run-configuration-edit-modal-cancel-button"
                class="button"
                @click="emits('cancel')"
            >
                {{ t('translations.pages.configEditor.editConfig.actions.cancel') }}
            </button>
        </template>
    </ModalCard>
</template>

<style lang="scss" scoped>
.switch {
    position: relative;
}

.path-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &__input {
        flex: 1;
    }
}
</style>
