import {SplashMessageFormat} from "../../base/pages/SplashMessageFormat";

export const SplashTranslation: SplashMessageFormat = {
    pageTitle: 'Запуск {appName}',
    gameUpdatesWarning: 'Оновлення гри можуть порушити роботу модифікацій. Якщо вийшло нове оновлення, будь ласка, зачекай, поки модифікації отримають відповідні оновлення.',
    menu: {
        helpLabel: 'Довідка',
        helpItems: {
            about: 'Про програму',
            faq: 'Часті запитання'
        },
    },
    actions: {
        goBack: 'Повернутися назад',
    },
    content: {
        main: {
            didYouKnow: 'Чи знаєш ти?',
            externalInstallWithModManager: `
                            Ти можеш використовувати кнопку «Встановити за допомогою Mod Manager»
                            на Thunderstore, щоб встановлювати модифікації за допомогою {appName}.
                        `,
            goToThunderstore: 'Перейти до Thunderstore',
            exportProfile: `
                        На екрані налаштувань можна експортувати вибраний профіль у вигляді файлу або коду.
                        Це дозволяє легко ділитися своїм списком модифікацій із друзями!
                        `,
            havingTrouble: {
                title: 'Виникли проблеми?',
                body: 'Надішли знімок екрана з помилкою в канал підтримки на Discord-сервері {appName}.',
                serverLinkText: 'Приєднатися до Discord-сервера {appName}',
            },
        },
        about: {
            title: 'Про програму {appName}',
            creator: 'Розробник програми — Ebkr.',
            techStack: {
                builtUsing: 'Програму створено за допомогою Quasar, який використовує такі технології:',
                electron: 'Electron',
                node: 'NodeJS',
                vue: 'Vue 3',
                typescript: 'TypeScript',
            }
        },
        faq: {
            title: 'Часті запитання',
            howToGetStarted: {
                title: 'З чого почати?',
                body: 'Перейди на вкладку «Онлайн» і завантаж улюблені модифікації. Натисни «Запустити з модифікаціями» та насолоджуйся грою.'
            },
            startingWithMods: {
                title: 'Запуск гри з модифікаціями',
                body: `
                            Запускати гру необхідно безпосередньо через менеджер.
                            Звичайний запуск через Steam не працюватиме без додаткового ручного налаштування.
                            `
            }
        }
    },
    states: {
        preparing: 'Підготовка',
        checkingForUpdates: 'Перевірка наявності оновлень',
        checkingForLocalCache: 'Перевірка списку модифікацій у локальному кеші',
        checkingForThunderstoreUpdates: 'Перевірка наявності оновлень списку модифікацій на Thunderstore',
        loadingLatestThunderstoreList: 'Завантаження останнього списку модифікацій із Thunderstore',
        pruningLocalCache: 'Видалення вилучених модифікацій із локального кешу',
        processingModList: 'Обробка списку модифікацій',
    }
}
