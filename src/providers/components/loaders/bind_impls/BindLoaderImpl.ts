import SettingsViewProvider from '../SettingsViewProvider';
import LocalModListProvider from '../LocalModListProvider';
import OnlineModListProvider from '../OnlineModListProvider';
import ConfigEditorProvider from '../ConfigEditorProvider';

export default class BindLoaderImpl {

    static bind() {
        SettingsViewProvider.provide(() => import("../../../../components/settings-components/SettingsView.vue"));
        LocalModListProvider.provide(() => import("../../../../components/views/LocalModList.vue"));
        OnlineModListProvider.provide(() => import("../../../../components/views/OnlineModListWithPanel.vue"));
        ConfigEditorProvider.provide(() => import("../../../../pages/v2/ConfigEditor.vue"));
    }

}
