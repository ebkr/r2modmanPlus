import { BannerMessageFormat } from '../../base/banners/BannerMessageFormat';

export const BannerTranslation: BannerMessageFormat = {
    concerningPackage: {
        text: 'У вас є моди, які більше не можна знайти на Thunderstore.',
        action: 'Натисніть тут, щоб переглянути пакети.',
    },
    managerUpdate: {
        title: 'Доступне оновлення {appName}.',
        linkText: 'Натисніть тут, щоб перейти на сторінку релізу.',
    },
    modListUpdate: {
        error: 'Помилка оновлення списку модів.',
        viewDetails: 'Переглянути деталі помилки',
        willKeepTrying: 'Менеджер продовжить спроби оновити список модів у фоновому режимі.',
        errorOccurred: 'Сталася помилка під час оновлення списку модів з Thunderstore.',
        blockedByDownloads: 'Однак список модів не можна оновити, поки триває завантаження модів.',
        waitForDownloads: 'Будь ласка, зачекайте, поки завантаження завершаться, перш ніж продовжувати.',
        retryPrompt: 'Сталася помилка під час оновлення списку модів з Thunderstore. Бажаєте {retryAction}?',
        retryAction: 'спробувати знову зараз',
    },
    updatableMods: {
        text: `
        У вас є {numberOfModsWithUpdates} мод з доступним оновленням. |
        У вас є {numberOfModsWithUpdates} моди з доступними оновленнями.
        `,
        updateAction: 'Оновити всі?',
    }
}
