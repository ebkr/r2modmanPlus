<template>
    <ManagerActivityBar />
    <div id="config-editor">
        <ConfigSelectionLayout v-show="editing === null" @edit="bindEdit($event)"/>
        <ConfigEditLayout :config-file="(editing as ConfigFile)" @changed="editing = null" v-if="editing"/>
    </div>
</template>

<script lang="ts" setup>
import ConfigSelectionLayout from '../../components/config-components/ConfigSelectionLayout.vue';
import ConfigFile from '../../model/file/ConfigFile';
import ConfigEditLayout from '../../components/v2/config-components/ConfigEditLayout.vue';
import ManagerActivityBar from '../../components/navigation/ManagerActivityBar.vue';
import { ref } from 'vue';

const editing = ref<ConfigFile | null>(null);

function bindEdit(editValue: ConfigFile | null) {
    editing.value = editValue;
}

</script>

<style lang="scss" scoped>
#config-editor {
    display: flex;
    flex-direction: column;
    grid-template-rows: 1fr;
    min-height: 0;
    max-height: 100vh;
    width: 100%;
    flex: 1;
}
</style>
