<script setup lang="ts">
import {RunConfigurationModalOpen} from "../../../components/modals/run-configuration/RunConfigurationRefs";
import {ref} from "vue";
import { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';
import { useRunConfigurations } from '../../composables/RunConfigurationComposable';
import RunConfigurationEditModal from './RunConfigurationEditModal.vue';
import RunConfigurationListModal from './RunConfigurationListModal.vue';

const {
    runConfigurations,
    createRunConfiguration,
    saveRunConfiguration,
    deleteRunConfiguration,
} = useRunConfigurations();

const editingConfiguration = ref<RunConfiguration | null>(null);

function closeModal() {
    RunConfigurationModalOpen.value = false;
}

function saveEditedConfiguration(configuration: RunConfiguration) {
    saveRunConfiguration(configuration);
    editingConfiguration.value = null;
}
</script>

<template>
    <RunConfigurationEditModal
        v-if="editingConfiguration"
        :configuration="editingConfiguration"
        @save="saveEditedConfiguration"
        @cancel="editingConfiguration = null"
    />
    <RunConfigurationListModal
        :is-open="RunConfigurationModalOpen && editingConfiguration === null"
        :run-configurations="runConfigurations"
        @create="editingConfiguration = createRunConfiguration()"
        @edit="editingConfiguration = $event"
        @delete="deleteRunConfiguration"
        @close="closeModal"
    />
</template>
