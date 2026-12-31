<script setup lang="ts">
import ModalCard from '../../ModalCard.vue';
import ExpandableCard from '../../../components/ExpandableCard.vue';
import { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';
import { Platform } from '../../../model/schema/ThunderstoreSchema';
import EnumResolver from '../../../model/enums/_EnumResolver';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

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

function getPlatformKey(platform: Platform) {
    return EnumResolver.from(Platform, platform);
}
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
            <h2 class="modal-title">{{ t('translations.modals.runConfiguration.list.title') }}</h2>
        </template>
        <template v-slot:body>
            <div v-if="runConfigurations.length === 0">
                <p>{{ t('translations.modals.runConfiguration.list.noRunConfigurations') }}</p>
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
                                    <li><strong>{{ t('translations.modals.runConfiguration.list.details.platform') }}</strong> {{ t(`translations.platforms.${getPlatformKey(config.platform)}`) }}</li>
                                    <li><strong>{{ t('translations.modals.runConfiguration.list.details.startModded') }}</strong> {{ config.launchesModded ? t('translations.modals.runConfiguration.list.details.yes') : t('translations.modals.runConfiguration.list.details.no') }}</li>
                                    <li><strong>{{ t('translations.modals.runConfiguration.list.details.arguments') }}</strong> {{ config.additionalLaunchArgs.trim().length > 0 ? config.additionalLaunchArgs : t('translations.modals.runConfiguration.list.details.none') }}</li>
                                    <li><strong>{{ t('translations.modals.runConfiguration.list.details.directLaunch') }}</strong> {{ config.directExecutableLaunch ? t('translations.modals.runConfiguration.list.details.yes') : t('translations.modals.runConfiguration.list.details.no') }}</li>
                                    <li v-if="config.directExecutableLaunch && config.overrideExecutablePath"><strong>{{ t('translations.modals.runConfiguration.list.details.executablePath') }}</strong> {{ config.overrideExecutablePath }}</li>
                                    <li v-if="config.directExecutableLaunch"><strong>{{ t('translations.modals.runConfiguration.list.details.instances') }}</strong> {{ config.instanceCount }}</li>
                                    <li v-if="config.directExecutableLaunch && config.instanceCount > 1"><strong>{{ t('translations.modals.runConfiguration.list.details.instanceDelay') }}</strong> {{ config.instanceDelayMs }}</li>
                                </ul>
                            </div>
                        </template>

                        <template v-slot:default>
                            <button class="inline-button button is-small" @click="emits('edit', config)">
                                <i class="fas fa-pen margin-right--half-width" />
                                {{ t('translations.modals.runConfiguration.list.actions.edit') }}
                            </button>
                            <button class="inline-button button is-small is-danger" @click="emits('delete', config.id)">
                                <i class="fas fa-trash margin-right--half-width" />
                                {{ t('translations.pages.configEditor.actions.delete') }}
                            </button>
                        </template>
                    </ExpandableCard>
                </div>
            </div>
            <div class="margin-top">
                <button id="run-configuration-list-modal-add-button" class="button" @click="emits('create')">
                    <i class="fas fa-plus margin-right--half-width" />
                    {{ t('translations.modals.runConfiguration.list.actions.add') }}
                </button>
            </div>
        </template>
        <template v-slot:footer>
            <button
                id="run-configuration-list-modal-close-button"
                class="button is-info"
                @click="emits('close')"
            >
                {{ t('translations.modals.actions.close') }}
            </button>
        </template>
    </ModalCard>
</template>

<style lang="scss" scoped>
.inline-button {
    align-self: center;
}
</style>
