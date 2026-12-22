import {EnumMessageFormat} from "../../base/enums/EnumMessageFormat";

export const EnumTranslation: EnumMessageFormat = {
    sortNaming: {
        CUSTOM: 'Власний',
        MOD_NAME: 'Назва моду',
        AUTHOR: 'Ім\'я автора',
        INSTALL_DATE: 'Дата встановлення',
    },
    sortDirection: {
        STANDARD: 'Стандартний',
        REVERSE: 'Зворотний',
    },
    sortLocalDisabledMods: {
        NONE: 'Немає',
        CUSTOM: 'Власний',
        FIRST: 'Спочатку',
        LAST: 'В кінці',
    },
    sortingStyle: {
        TRENDING: 'У тренді',
        NEW_AND_TRENDING: 'Нові та у тренді',
        RELEVANCE: 'Релевантність',
        LAST_UPDATED: 'Останнє оновлення',
        ALPHABETICAL: 'За алфавітом',
        DOWNLOADS: 'Кількість завантажень',
        RATING: 'Рейтинг',
    },
    launchType: {
        AUTO: 'Авто',
        NATIVE: 'Нативний',
        PROTON: 'Proton',
    },
    sortConfigFile: {
        NAME: 'Назва',
        LAST_UPDATED: 'Останнє оновлення'
    }
}
