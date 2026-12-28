<template>
    <div id="config-edit-layout">
        <nav class="c-breadcrumbs" aria-label="Breadcrumb">
            <div class="activity-bar__group">
                <button class="activity-bar__context-item" type="button" @click.prevent.stop="emits('changed')">
                    {{ t('translations.pages.configEditor.hero.title') }}
                </button>
                <i class="fas fa-angle-right c-breadcrumbs__separator"></i>
                <button class="activity-bar__context-item c-breadcrumbs__current" type="button" aria-current="page" @click.prevent.stop>
                    <span class="c-breadcrumbs__path" v-if="fileDirectory.length > 0">{{ fileDirectory }}</span>
                    <strong class="c-breadcrumbs__file">{{ fileName }}</strong>
                </button>
            </div>
        </nav>
        <ConfigEntryEditor :config-file="configFile" v-if="isEntryEditor" @changed="() => emits('changed')"/>
        <ConfigRawEditor :file-path="configFile.getPath()" @changed="() => emits('changed')" v-else />
    </div>
</template>

<script setup lang="ts">
import ConfigFile from "../../../model/file/ConfigFile";
import {computed} from "vue";
import ConfigEntryEditor from "./ConfigEntryEditor.vue";
import ConfigRawEditor from "../../config-components/ConfigRawEditor.vue";
import { useI18n } from 'vue-i18n';

export type ConfigEditLayoutProps = {
    configFile: ConfigFile;
}

const { t, d, messages, locale } = useI18n();

const props = defineProps<ConfigEditLayoutProps>();
const emits = defineEmits<{
    (e: 'changed'): void;
}>();

const fileName = computed(() => {
    const name = props.configFile.getName();
    return name.substring(name.lastIndexOf('/') + 1);
});

const fileDirectory = computed(() => {
    const name = props.configFile.getName();
    const separatorIndex = name.lastIndexOf('/');
    return separatorIndex >= 0 ? name.substring(0, separatorIndex + 1) : '';
});

const isEntryEditor = computed(() => {
    return props.configFile.getName().endsWith(".cfg")
});
</script>

<style lang="scss" scoped>
#config-edit-layout {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
}

.c-breadcrumbs {
    min-width: 0;
    padding: 0.5rem 1.5rem 0.5rem 0;

    button {
        font-size: 1rem;
    }

    .activity-bar__group {
        min-width: 0;
    }

    &__separator, &__path {
        color: var(--v2-secondary-text-color);
    }

    &__separator {
        flex: none;
    }

    &__current {
        min-width: 0;
        gap: 0;
        cursor: default;
    }

    &__path {
        overflow: hidden;
        text-overflow: ellipsis;
    }

    &__file {
        flex: none;
        color: var(--v2-primary-text-color);
    }
}
</style>
