<script setup lang="ts">
import ModalCard from '../../ModalCard.vue';
import {RunConfigurationModalOpen} from "../../../components/modals/run-configuration/RunConfigurationRefs";
import {computed, ref, watchEffect} from "vue";
import Game from "../../../model/game/Game";
import {getStore} from "../../../providers/generic/store/StoreProvider";
import {State} from "../../../store";
import {getLaunchType, LaunchType} from "../../../model/real_enums/launch/LaunchType";
import {areWrapperArgumentsProvided, getDeterminedLaunchType, getWrapperLaunchArgs} from "../../../utils/LaunchUtils";
import CopyToClipboardButton from "../../buttons/CopyToClipboardButton.vue";
import ManagerSettings from "../../../r2mm/manager/ManagerSettings";
import { useI18n } from 'vue-i18n';
import EnumResolver from '../../../model/enums/_EnumResolver';
import type { RunConfiguration } from '../../../model/run-configuration/RunConfiguration';

const store = getStore<State>();
const { t } = useI18n();

const activeGame = computed<Game>(() => store.state.activeGame);

function closeModal() {
  RunConfigurationModalOpen.value = false;
}

const runConfigurations = ref<RunConfiguration[]>([]);

</script>

<template>
    <ModalCard id="launch-type-modal" v-show="RunConfigurationModalOpen" :is-active="RunConfigurationModalOpen" :can-close="true" @close-modal="closeModal">
        <template v-slot:header>
            <h2 class="modal-title">
                Edit Run Configurations
            </h2>
        </template>
        <template v-slot:body>
            You have no run configurations for this game
        </template>
        <template v-slot:footer>
            <button id="launch-type-modal-update-button" class="button is-info" @click="closeModal">
                Save changes
            </button>
        </template>
    </ModalCard>
</template>
