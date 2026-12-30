<script setup lang="ts">
import { computed, ref } from 'vue';
import ModalCard from '../../ModalCard.vue';
import Game from '../../../model/game/Game';
import { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';
import { StorePlatform } from '../../../model/platform/StorePlatform';
import { Platform } from '../../../model/schema/ThunderstoreSchema';
import { getStore } from '../../../providers/generic/store/StoreProvider';
import InteractionProvider from '../../../providers/ror2/system/InteractionProvider';
import path from '../../../providers/node/path/path';
import R2Error from '../../../model/errors/R2Error';
import { State } from '../../../store';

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

async function browseForExecutable() {
    const exeNames = activeGame.value.exeName;
    const files = await InteractionProvider.instance.selectFile({
        title: `Locate ${activeGame.value.displayName} executable`,
        buttonLabel: "Select executable",
        filters: [{
            name: exeNames[0]!.split(".")[0]!,
            extensions: exeNames.map(exeName => exeName.split(".")[1]!),
        }],
    });
    if (files.length !== 1) {
        return;
    }
    const fileName = path.basename(files[0]!).toLowerCase();
    if (!exeNames.some(exeName => exeName.toLowerCase() === fileName)) {
        store.commit('error/handleError', new R2Error(
            "Invalid executable",
            `The executable must be one of: ${exeNames.join(", ")}`,
        ));
        return;
    }
    draft.value.overrideExecutablePath = files[0]!;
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
            <h2 class="modal-title">Edit run configuration</h2>
        </template>
        <template v-slot:body>
            <div class="input-group margin-bottom">
                <label for="run-configuration-name">Name</label>
                <input
                    v-model.trim="draft.name"
                    id="run-configuration-name"
                    class="input"
                    type="text"
                    autocomplete="off"
                />
            </div>
            <div class="input-group margin-bottom">
                <label for="run-configuration-platform">Platform</label>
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
                        {{ StorePlatform[storePlatform] }}
                    </option>
                </select>
            </div>
            <div class="margin-bottom" role="radiogroup" aria-labelledby="run-configuration-launch-mode-label">
                <div class="input-group">
                    <label id="run-configuration-launch-mode-label">Based on</label>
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
                        Start modded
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
                        Start vanilla
                    </label>
                </div>
            </div>
            <div v-if="supportsAdditionalLaunchArgs" class="input-group margin-bottom">
                <label for="run-configuration-launch-args">Additional launch arguments</label>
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
                <label for="run-configuration-direct-launch">Launch the executable directly</label>
            </div>
            <div v-if="draft.directExecutableLaunch" class="input-group">
                <label for="run-configuration-executable-path">Executable path override</label>
                <div class="path-row">
                    <input
                        id="run-configuration-executable-path"
                        class="input path-row__input"
                        type="text"
                        :value="draft.overrideExecutablePath || 'Not set'"
                        readonly
                    />
                    <button class="button" @click="browseForExecutable">Browse</button>
                    <button class="button" :disabled="!draft.overrideExecutablePath" @click="draft.overrideExecutablePath = null">Clear</button>
                </div>
            </div>
        </template>
        <template v-slot:footer>
            <button
                id="run-configuration-edit-modal-save-button"
                class="button is-info"
                :disabled="draft.name.length === 0"
                @click="emits('save', draft)"
            >
                Save
            </button>
            <button
                id="run-configuration-edit-modal-cancel-button"
                class="button"
                @click="emits('cancel')"
            >
                Cancel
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
