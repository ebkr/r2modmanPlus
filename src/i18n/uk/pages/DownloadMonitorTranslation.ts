import { DownloadMonitorMessageFormat } from '../../base/pages/DownloadMonitorMessageFormat';

export const DownloadMonitorTranslation: DownloadMonitorMessageFormat = {
    title: {
        text: 'Завантаження',
        subtitle: 'Відстеження перебігу завантажень'
    },
    actions: {
        retry: 'Повторити',
        remove: 'Видалити'
    },
    state: {
        hasNothing: {
            inform: `Наразі нічого не завантажується`,
            action: 'Натисни тут, щоб завантажити щось'
        },
        hasContent: {
            action: 'Очистити завершені',
            downloadFailed: 'Не вдалося завантажити',
            downloadComplete: 'Завантаження завершено'
        },
        modProgress: {
            downloading: 'Завантаження: {modName}',
            extracting: 'Розпакування: {modName}',
            progress: '{progress}% із {totalSize}',
            installing: 'Встановлення: {modName}',
            waiting: 'Очікування завершення завантаження',
            installProgress: 'Виконано {progress}%',
        }
    }
}
