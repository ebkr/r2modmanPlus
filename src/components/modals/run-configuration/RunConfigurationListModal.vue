<script setup lang="ts">
import ModalCard from '../../ModalCard.vue';
import ExpandableCard from '../../../components/ExpandableCard.vue';
import { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';
import { StorePlatform } from '../../../model/platform/StorePlatform';

defineProps<{
    isOpen: boolean;
    runConfigurations: RunConfiguration[];
}>();

const emits = defineEmits<{
    (e: 'create'): void;
    (e: 'edit', configuration: RunConfiguration): void;
    (e: 'delete', id: string): void;
    (e: 'close'): void;
}>();
</script>

<template>
    <ModalCard
        id="run-configuration-list-modal"
        v-show="isOpen"
        :is-active="isOpen"
        :can-close="true"
        @close-modal="emits('close')"
    >
        <template v-slot:header>
            <h2 class="modal-title">Run configurations</h2>
        </template>
        <template v-slot:body>
            <div v-if="runConfigurations.length === 0">
                <p>You have no run configurations for this game</p>
            </div>
            <div v-else>
                <div
                    v-for="config in runConfigurations"
                    :key="config.id"
                    class="run-config-item"
                >
                    <ExpandableCard
                        :id="`run-config-${config.id}`"
                        :allowSorting="false"
                    >
                        <template v-slot:title>
                            {{ config.name }}
                        </template>

                        <template v-slot:description>
                            <div>
                                <ul>
                                    <li><strong>Platform:</strong> {{ StorePlatform[config.platform] }}</li>
                                    <li><strong>Start modded:</strong> {{ config.launchesModded ? 'Yes' : 'No' }}</li>
                                    <li><strong>Arguments:</strong> {{ config.additionalLaunchArgs.trim().length > 0 ? config.additionalLaunchArgs : 'None' }}</li>
                                    <li><strong>Direct launch:</strong> {{ config.directExecutableLaunch ? 'Yes' : 'No' }}</li>
                                    <li v-if="config.directExecutableLaunch && config.overrideExecutablePath"><strong>Executable path:</strong> {{ config.overrideExecutablePath }}</li>
                                </ul>
                            </div>
                        </template>

                        <template v-slot:default>
                            <button class="inline-button button is-small" @click="emits('edit', config)">
                                <i class="fas fa-pen margin-right--half-width" />
                                Edit
                            </button>
                            <button class="inline-button button is-small is-danger" @click="emits('delete', config.id)">
                                <i class="fas fa-trash margin-right--half-width" />
                                Delete
                            </button>
                        </template>
                    </ExpandableCard>
                </div>
            </div>
            <div class="margin-top">
                <button id="run-configuration-list-modal-add-button" class="button" @click="emits('create')">
                    <i class="fas fa-plus margin-right--half-width" />
                    Add run configuration
                </button>
            </div>
        </template>
        <template v-slot:footer>
            <button
                id="run-configuration-list-modal-close-button"
                class="button is-info"
                @click="emits('close')"
            >
                Close
            </button>
        </template>
    </ModalCard>
</template>

<style lang="scss" scoped>
.inline-button {
    align-self: center;
}
</style>
