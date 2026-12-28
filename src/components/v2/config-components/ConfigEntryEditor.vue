<template>
    <div class="c-editor">
        <div class="c-editor__toolbar" v-if="configurationFileHolder.configurationFile.sections">
            <DeferredInput class="c-editor__search" v-model="searchQuery" autocomplete="off"
                           :placeholder="t('translations.pages.configEditor.editConfig.searchPlaceholder')"/>
            <div class="c-editor__actions">
                <span class="c-editor__unsaved" v-if="isDirty">{{ t('translations.pages.configEditor.editConfig.unsavedChanges') }}</span>
                <button class="button is-info" :disabled="!isDirty" @click="save">{{ t('translations.pages.configEditor.editConfig.actions.save') }}</button>
                <button class="button is-danger" @click="cancel">{{ t('translations.pages.configEditor.editConfig.actions.cancel') }}</button>
            </div>
        </div>
        <div class="c-editor__main" v-if="configurationFileHolder.configurationFile.sections">
            <div class="c-editor__entries" id="config-entries">
                <p v-if="!configurationFileHolder.configurationFile.sections.some(isSectionVisible)">
                    {{ t('translations.pages.configEditor.editConfig.noResults') }}
                </p>
                <section class="c-section" v-for="(section, sectionIndex) of configurationFileHolder.configurationFile.sections"
                         v-show="isSectionVisible(section)" :id="`config-section-${sectionIndex}`" :key="`section-${sectionIndex}-${section.sectionName}`">
                    <header class="c-section__header" @click="() => toggleSectionVisibility(section)">
                        <i class="fas" :class="isSectionExpanded(section) ? 'fa-angle-down' : 'fa-angle-right'"></i>
                        <h3 class="c-section__title">{{ section.sectionName }}</h3>
                        <span class="c-section__count">{{ section.entries.length }}</span>
                    </header>
                    <div v-if="isSectionExpanded(section)">
                        <template v-for="(entry, entryIndex) of section.entries" :key="`entry-${entryIndex}-${section.sectionName}`">
                            <div class="c-entry" :class="{'c-entry--modified': isEntryModified(entry)}" v-if="isEntryVisible(entry)">
                                <div class="c-entry__info">
                                    <p class="c-entry__name">{{ entry.entryName }}</p>
                                    <template v-for="(comment, commentIndex) of getAppropriateCommentLines(entry)" :key="`description-comment-${commentIndex}-${section.sectionName}`">
                                        <p class="c-entry__description" v-if="comment.isDescription">{{ comment.displayValue }}</p>
                                    </template>
                                    <div class="c-entry__meta">
                                        <template v-for="(comment, commentIndex) of getAppropriateCommentLines(entry)" :key="`metadata-comment-${commentIndex}-${section.sectionName}`">
                                            <span class="c-entry__meta-item" v-if="!comment.isDescription"><span class="c-entry__meta-label">{{ splitMeta(comment.displayValue)[0] }}</span><span class="c-entry__meta-value">{{ splitMeta(comment.displayValue)[1] }}</span></span>
                                        </template>
                                    </div>
                                    <a class="c-entry__toggle" href="#" v-if="isDisplayTooLong(entry)" @click.prevent="() => toggleEntryExpansion(entry)">
                                        {{ t(`translations.pages.configEditor.editConfig.actions.${entriesWithExpandedComments.includes(entry) ? 'showLess' : 'showMore'}`) }}
                                    </a>
                                </div>
                                <div class="c-entry__control">
                                    <div class="c-entry__switch" v-if="entry.displayType === 'boolean'">
                                        <input type="checkbox" class="switch is-info" :id="`config-switch-${sectionIndex}-${entryIndex}`"
                                               :checked="entry.value.toLowerCase() === 'true'"
                                               @change="(e: Event) => entry.value = (e.target as HTMLInputElement).checked ? 'true' : 'false'"/>
                                        <label :for="`config-switch-${sectionIndex}-${entryIndex}`">
                                            <span :class="{'c-entry__switch-off': entry.value.toLowerCase() !== 'true'}">{{ entry.value }}</span>
                                        </label>
                                    </div>
                                    <select class="select select--full" v-model="entry.value" v-else-if="entry.displayType === 'single-select'">
                                        <option :value="entry.value" v-if="!getSelectOptions(entry).includes(entry.value)">
                                            {{ entry.value }}
                                        </option>
                                        <option v-for="(opt, optIndex) in getSelectOptions(entry)" :value="opt">
                                            {{ opt }}
                                        </option>
                                    </select>
                                    <MultiSelect v-else-if="entry.displayType === 'multi-select'"
                                                 :placeholder="t('translations.pages.configEditor.editConfig.selectOption')"
                                                 :selected="entry.value.split(',')"
                                                 :options="getSelectOptions(entry)"
                                                 @selection-changed="(newSelection) => updateEntryMultiSelect(entry, newSelection)"/>
                                    <input v-else type="text" class="input" v-model="entry.value"/>
                                    <button class="button" v-if="isEntryModified(entry)"
                                            :title="t('translations.pages.configEditor.editConfig.actions.undo')"
                                            @click="() => entry.value = originalValues.get(entry)!">
                                        <span class="icon"><i class="fas fa-undo"></i></span>
                                    </button>
                                </div>
                            </div>
                        </template>
                    </div>
                </section>
            </div>
            <nav class="c-editor__nav">
                <h2 class="c-editor__nav-title">{{ t('translations.pages.configEditor.editConfig.sections') }}</h2>
                <template v-for="(section, sectionIndex) in configurationFileHolder.configurationFile.sections" :key="`li-section-${sectionIndex}-${section.sectionName}`">
                    <a href="#" class="c-editor__nav-link" v-if="section.sectionName.length > 0 && isSectionVisible(section)"
                       @click.prevent="() => scrollToSection(section, sectionIndex)">{{ section.sectionName }}</a>
                </template>
            </nav>
        </div>
    </div>
</template>

<script lang="ts" setup>
import ConfigFile from "../../../model/file/ConfigFile";
import MultiSelect from '../../input/MultiSelect.vue';
import DeferredInput from '../../DeferredInput.vue';
import {
    buildConfigurationFileFromPath, ConfigurationEntry,
    ConfigurationFile,
    ConfigurationSection,
    getSelectOptions, saveConfigurationFile
} from '../../../utils/ConfigUtils';
import { computed, nextTick, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';

export type ConfigEntryEditorProps = {
    configFile: ConfigFile;
}

const { t } = useI18n();

const props = defineProps<ConfigEntryEditorProps>();
const emits = defineEmits<{
    (e: 'changed'): void
}>();

const configurationFileHolder = reactive({
    configurationFile: {} as ConfigurationFile,
});
const collapsedSections = ref<ConfigurationSection[]>([]);
const entriesWithExpandedComments = ref<ConfigurationEntry[]>([]);

const searchQuery = ref('');
const originalValues = new Map<ConfigurationEntry, string>();

buildConfigurationFileFromPath(props.configFile.getPath())
    .then(value => {
        const file = reactive(value) as ConfigurationFile;
        file.sections.forEach(section => section.entries.forEach(entry => originalValues.set(entry, entry.value)));
        configurationFileHolder.configurationFile = file;
    });

const query = computed(() => searchQuery.value.trim().toLowerCase());

const isDirty = computed(() => {
    const sections = configurationFileHolder.configurationFile.sections ?? [];
    return sections.some(section => section.entries.some(isEntryModified));
});

function isEntryModified(entry: ConfigurationEntry): boolean {
    return originalValues.get(entry) !== entry.value;
}

function isEntryVisible(entry: ConfigurationEntry): boolean {
    return entry.entryName.toLowerCase().includes(query.value)
        || entry.commentLines.some(line => line.displayValue.toLowerCase().includes(query.value));
}

function isSectionVisible(section: ConfigurationSection): boolean {
    return query.value.length === 0 || section.entries.some(isEntryVisible);
}

function isSectionExpanded(section: ConfigurationSection): boolean {
    return query.value.length > 0 || !collapsedSections.value.includes(section);
}

function scrollToSection(section: ConfigurationSection, sectionIndex: number) {
    collapsedSections.value = collapsedSections.value.filter(value => value !== section);
    nextTick(() => {
        const container = document.getElementById('config-entries');
        const target = document.getElementById(`config-section-${sectionIndex}`);
        if (container && target) {
            const offset = target.getBoundingClientRect().top - container.getBoundingClientRect().top;
            container.scrollBy({ top: offset - 20, behavior: 'smooth' });
        }
    });
}

function toggleSectionVisibility(section: ConfigurationSection) {
    const collapsedSectionIndex = collapsedSections.value.indexOf(section);
    if (collapsedSectionIndex >= 0) {
        collapsedSections.value.splice(collapsedSectionIndex, 1);
    } else {
        collapsedSections.value.push(section);
    }
}

function save() {
    saveConfigurationFile(configurationFileHolder.configurationFile);
    emits('changed');
}

function cancel() {
    emits('changed');
}

function isDisplayTooLong(entry: ConfigurationEntry): boolean {
    if (entry.commentLines.length > 5) {
        return true;
    }
    return entry.commentLines.findIndex(value => value.displayValue.length >= 200) >= 0;
}

function getAppropriateCommentLines(entry: ConfigurationEntry) {
    if (!entriesWithExpandedComments.value.includes(entry)) {
        const commentLines = [...entry.commentLines]
            .slice(0, 5)
            .map(value => {
                return {
                    ...value,
                    displayValue: value.displayValue.length > 200
                        ? value.displayValue.substring(0, 200) + "..."
                        : value.displayValue,
                };
            });
        return commentLines;
    }
    return entry.commentLines;
}

function toggleEntryExpansion(entry: ConfigurationEntry) {
    const entryIndex = entriesWithExpandedComments.value.indexOf(entry);
    if (entryIndex >= 0) {
        entriesWithExpandedComments.value.splice(entryIndex, 1);
    } else {
        entriesWithExpandedComments.value.push(entry);
    }
}

function splitMeta(text: string): [string, string] {
    const separatorIndex = text.indexOf(':');
    return separatorIndex < 0
        ? ['', text]
        : [text.substring(0, separatorIndex + 1), text.substring(separatorIndex + 1)];
}

function updateEntryMultiSelect(entry: ConfigurationEntry, newSelections: string[]) {
    entry.value = newSelections.map(value => value.trim()).join(', ');
}

</script>

<style lang="scss" scoped>
.c-editor {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    text-align: left;
    color: var(--v2-primary-text-color);

    &__toolbar {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.75rem 1.5rem 0.75rem 0;
        border-bottom: 1px solid var(--v2-table-row-border-color);
    }

    &__search {
        flex: 1;
        max-width: 400px;
    }

    &__unsaved {
        font-size: 0.85rem;
        color: var(--v2-secondary-text-color);
    }

    &__actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-left: auto;
        white-space: nowrap;
    }

    &__main {
        display: grid;
        grid-template-columns: minmax(0, 3fr) minmax(10rem, 1fr);
        flex: 1;
        min-height: 0;
        overflow: hidden;
    }

    &__entries {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        padding: 0 1.5rem 2rem 0;
        overflow-y: auto;
        word-break: break-word;

        > :first-child {
            margin-top: 1.25rem;
        }
    }

    &__nav-title {
        margin-bottom: 0.5rem;
        line-height: 1.5;
        font-size: 0.9rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--v2-secondary-text-color);
    }

    &__nav {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding: 1.25rem 1rem;
        overflow-y: auto;
        word-break: break-word;
    }
}

.c-section {
    border: 1px solid var(--v2-table-row-border-color);

    &__header {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.75rem 1.25rem;
        cursor: pointer;
        user-select: none;
        background: var(--background);

    }

    &__title {
        margin: 0;
        line-height: 3;
        font-size: 1rem;
        font-weight: 600;
    }

    &__count {
        font-size: 0.85rem;
        color: var(--v2-secondary-text-color);
    }
}

.c-entry {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(14rem, 2fr);
    gap: 1.5rem;
    align-items: start;
    padding: 1.1rem 1.25rem;
    border-top: 1px solid var(--v2-table-row-border-color);
    border-left: 3px solid transparent;

    &--modified {
        border-left-color: var(--v2-link-text-color);
    }
}

.c-entry {
    &__control {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;

        > * {
            flex: 1;
            min-width: 0;
        }

        > .button {
            flex: none;
        }
    }

    &__switch {
        .switch[type=checkbox] + label {
            height: 2.5rem;
            margin-top: 0;
            padding-top: 0;
            gap: 0.5rem;
        }
    }

    &__switch-off {
        color: var(--v2-secondary-text-color);
    }

    &__name {
        margin: 0 0 0.25rem;
        font-weight: 600;
    }

    &__description {
        margin: 0 0 0.25rem;
        font-size: 0.9rem;
        color: var(--v2-secondary-text-color);
    }

    &__meta {
        display: flex;
        flex-wrap: wrap;
        gap: 0.2rem 1.25rem;
        margin-top: 0.4rem;
    }

    &__meta-item {
        font-size: 0.8rem;
        line-height: 1.5;
    }

    &__meta-label {
        margin-right: 0.3em;
        color: var(--v2-secondary-text-color);
    }

    &__meta-value {
        color: var(--v2-primary-text-color);
    }

    &__toggle {
        display: inline-block;
        margin-top: 0.4rem;
        font-size: 0.85rem;
    }
}

@media (max-width: 900px) {
    .c-entry {
        grid-template-columns: minmax(0, 1fr);
        gap: 0.75rem;
    }
}
</style>
