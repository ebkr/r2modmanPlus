import { ManagerMessageFormat } from '../../base/pages/ManagerMessageFormat';

export const ManagerTranslation: ManagerMessageFormat = {
    navigation: {
        gameActions: {
            startModded: 'Запустити з модами',
            startVanilla: 'Запустити без модів'
        },
        modsActions: {
            label: 'Моди',
            installed: 'Встановлені',
            online: 'Онлайн'
        },
        otherActions: {
            label: 'Інше',
            configEditor: 'Редактор конфігів',
            settings: 'Налаштування',
            help: 'Допомога',
        },
        profileSwitcher: {
            label: 'Профіль',
            gameIconAltText: 'Зображення гри',
            close: 'Закрити',
        },
        activityBar: {
            exportProfile: 'Експортувати профіль',
            exportToCode: 'Експортувати в код',
            exportToFile: 'Експортувати у файл',
            refreshingModList: 'Оновлення списку модів: {progress}%',
        }
    },
    installed: {
        noModsInstalled: {
            title: 'Схоже, у вас немає встановлених модів',
            content: 'Ви можете натиснути вкладку «Онлайн» зліва, щоб переглянути всі доступні моди.',
        },
        searchAndSort: {
            search: {
                label: 'Пошук',
                placeholder: 'Шукати встановлений мод',
            },
            sort: {
                label: 'Сортування',
                disabledPositions: {
                    label: 'Вимкнені',
                }
            }
        },
        localModCard: {
            labels: {
                deprecated: 'Застарілий',
                disabled: 'Вимкнений'
            },
            display: {
                byline: 'v{version} від {author}',
                installedAt: 'Встановлено: {formattedDate}',
                releasedAt: 'Випущено: {formattedDate}',
            },
            concerning: {
                recommendation: 'Рекомендується видалити цей мод.',
            },
            tooltips: {
                updateAvailable: 'Доступне оновлення',
                dependencyIssue: 'Є проблема із залежностями цього моду',
                disable: 'Вимкнути',
                enable: 'Увімкнути',
                donate: 'Підтримати автора моду',
                willNotBeUsed: 'Цей мод не буде використовуватися в грі',
            },
            actions: {
                uninstall: 'Видалити',
                disable: 'Вимкнути',
                enable: 'Увімкнути',
                associated: 'Пов’язані',
                openWebsite: 'Вебсайт',
                update: 'Оновити',
                downloadDependency: 'Завантажити залежність',
                enableSpecific: 'Увімкнути {dependencyName}',
                donate: 'Підтримати',
            }
        },
        expandableCard: {
            imageAltText: 'Зображення моду',
            funkyModeAltText: 'Накладка веселого режиму',
            tooltips: {
                dragToReorder: 'Перетягніть, щоб змінити порядок',
                expand: 'Розгорнути',
                collapse: 'Згорнути',
            }
        },
    },
    online: {
        previewPanel: {
            author: 'Від {author}',
            metadata: {
                downloads: 'Завантаження: {downloads}',
                likes: 'Вподобання: {likes}',
                lastUpdated: 'Останнє оновлення: {date}',
                categories: 'Категорії: {categories}',
            },
            actions: {
                download: 'Завантажити',
                viewOnline: 'Переглянути онлайн',
                donate: 'Підтримати',
            },
            tabs: {
                readme: 'README',
                changelog: 'CHANGELOG',
                dependencies: 'Залежності ({dependencyCount})',
            },
            packageInformation: 'Інформація про пакет',
            nsfwWarning: 'Цей мод може містити потенційно відвертий матеріал',
            fetchingData: 'Отримання даних',
            noDependencies: 'У цього моду немає залежностей',
            unableToFetchReadme: 'Не вдалося отримати README',
            unableToFetchChangelog: 'Не вдалося отримати CHANGELOG',
        },
        topbar: {
            search: {
                label: 'Пошук',
                placeholder: 'Шукати мод',
            },
            sort: 'Сортування',
            filter: 'Фільтр',
        },
        pagination: {
            changePageInfo: 'Використовуйте цифри нижче, щоб змінити сторінку',
            noFoundMods: 'Моди, що відповідають пошуку, не знайдено',
            noMods: 'Моди недоступні',
        },
        modList: {
            tooltips: {
                pinned: {
                    short: 'Закріплено',
                    long: 'Закріплено на Thunderstore'
                },
                deprecated: {
                    short: 'Застарілий',
                    long: 'Цей мод потенційно зламаний'
                },
                donate: 'Підтримати автора моду',
                installed: 'Мод уже встановлено',
                nsfw: 'Мод позначено як NSFW',
            },
            mod: {
                author: 'Від {author}'
            },
            actions: {
                download: 'Завантажити',
                website: 'Вебсайт',
            }
        }
    },
    actions: {
        locateGameExecutable: 'Знайти виконуваний файл {gameName}',
        selectExecutable: 'Вибрати виконуваний файл',
        locateGameLaunchHelper: 'Знайти виконуваний файл gamelaunchhelper',
        locateSteamExecutable: 'Знайти виконуваний файл Steam',
    }
}
