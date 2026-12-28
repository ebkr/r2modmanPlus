import { ConfigEditorMessageFormat } from '../../base/pages/ConfigEditorMessageFormat';

export const ConfigEditorTranslation: ConfigEditorMessageFormat = {
    hero: {
        title: 'Редактор конфігурації',
        subtitle: 'Вибери файл конфігурації для редагування'
    },
    warning: {
        content: 'Файли конфігурації створюються після першого запуску гри зі встановленою модифікацією.'
    },
    loading: 'Пошук файлів конфігурації',
    actions: {
        delete: 'Видалити',
        editConfig: 'Редагувати конфігурацію',
        openFile: 'Відкрити файл',
        search: {
            label: 'Пошук',
            placeholder: 'Пошук файлу конфігурації',
        },
        sort: {
            label: 'Сортування'
        }
    },
    editConfig: {
        actions: {
            cancel: 'Скасувати',
            save: 'Зберегти',
            showMore: 'Показати більше',
            showLess: 'Показати менше'
        },
        sections: 'Розділи',
        hiddenCount: '(1 прихований) | ({count} прихованих)',
        selectOption: 'Вибери варіант',
        subtitle: 'Редагування файлу конфігурації'
    }
};
