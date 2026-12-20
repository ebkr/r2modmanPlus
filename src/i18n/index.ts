import langEn, { dateTimeFormat as enDateTimeFormat } from './en';
import langFr, { dateTimeFormat as frDateTimeFormat } from './fr';
import langKo, { dateTimeFormat as koDateTimeFormat } from './ko';
import langUk, { dateTimeFormat as ukDateTimeFormat } from './uk';
import langRu, { dateTimeFormat as ruDateTimeFormat } from './ru';
import langRo, { dateTimeFormat as roDateTimeFormat } from './ro';
import langZhCn, { dateTimeFormat as zhCnDateTimeFormat } from './zh-CN';
import { PlatformMessageFormat } from './base/platforms/PlatformMessageFormat';
import { ModListStatusMessageFormat } from './base/modListStatus/ModListStatusMessageFormat';
import { BannerMessageFormat } from './base/banners/BannerMessageFormat';
import { ModalMessageFormat } from './base/modals/ModalMessageFormat';
import { GameSelectionMessageFormat } from './base/pages/GameSelectionMessageFormat';
import { SplashMessageFormat } from './base/pages/SplashMessageFormat';
import { ProfileSelectionMessageFormat } from './base/pages/ProfileSelectionMessageFormat';
import { ManagerMessageFormat } from './base/pages/ManagerMessageFormat';
import {EnumMessageFormat} from "./base/enums/EnumMessageFormat";
import { HelpMessageFormat } from './base/pages/HelpMessageFormat';
import { SettingsMessageFormat } from './base/pages/SettingsMessageFormat';
import { ConfigEditorMessageFormat } from './base/pages/ConfigEditorMessageFormat';
import { DownloadMonitorMessageFormat } from './base/pages/DownloadMonitorMessageFormat';
import { LinuxSetupMessageFormat } from './base/pages/LinuxSetupMessageFormat';
import { Error404MessageFormat } from './base/pages/Error404MessageFormat';

metadata: {
    name: 'Українська',
    locale: 'uk-UA',
    wip: 'УП'
},

export default {
    'en': langEn,
    'fr': langFr,
    'ko': langKo,
    'uk': langUk,
    'ru': langRu,
    'ro': langRo,
    'zh-CN': langZhCn,
};

export const datetimeFormats = {
    [langEn.metadata.locale]: enDateTimeFormat,
    [langFr.metadata.locale]: frDateTimeFormat,
    [langKo.metadata.locale]: koDateTimeFormat,
    [langUk.metadata.locale]: ukDateTimeFormat,
    [langRu.metadata.locale]: ruDateTimeFormat,
    [langRo.metadata.locale]: roDateTimeFormat,
    [langZhCn.metadata.locale]: zhCnDateTimeFormat,
};

// TODO - Use for language selection screens
export type MessageMetadata = {
    name: string;
    locale: string;
    wip?: string;
}

export type MessageFormat = {
    metadata: MessageMetadata;
    translations: {
        pages: {
            gameSelection: GameSelectionMessageFormat,
            splash: SplashMessageFormat,
            profileSelection: ProfileSelectionMessageFormat,
            manager: ManagerMessageFormat,
            help: HelpMessageFormat,
            settings: SettingsMessageFormat,
            configEditor: ConfigEditorMessageFormat,
            downloadMonitor: DownloadMonitorMessageFormat,
            linuxSetup: LinuxSetupMessageFormat,
            error404: Error404MessageFormat,
        },
        platforms: PlatformMessageFormat;
        modListStatus: ModListStatusMessageFormat;
        banners: BannerMessageFormat;
        modals: ModalMessageFormat;
        enums: EnumMessageFormat;
    }
}

export type DateTimeFormat = {
    short: Intl.DateTimeFormatOptions;
    long: Intl.DateTimeFormatOptions;
}
