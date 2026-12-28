import { ModalMessageFormat } from '../../base/modals/ModalMessageFormat';

export const ModalTranslation: ModalMessageFormat = {
    failedToSetSteamFolder: {
        title: 'Не вдалося встановити папку Steam',
        steamExecutableNotSelected: 'Виконуваний файл Steam не вибрано.',
        solution: 'Якщо ця помилка з’явилася, але виконуваний файл правильний, запустіть програму від імені адміністратора.'
    },
    failedToSetTheGameFolder: {
        title: 'Не вдалося встановити папку {gameName}',
        listedExecutableNames: 'Виконуваний файл має бути одним із наступних: "{options}".',
        executableMustBeOneOf: 'Вибраний виконуваний файл має бути одним із наступних:',
        solution: 'Якщо ця помилка з’явилася, але виконуваний файл правильний, запустіть програму від імені адміністратора.'
    },
    clearingGameDirectory: {
        title: 'Очистити каталог встановлення {gameName}',
        warning: 'Це видалить усі файли в каталозі гри.',
        steamWillBeStarted: `
            Це видалить каталог гри та запропонує Steam перевірити цілісність {gameName}.
        `,
        checkSteamForProgress: `
            Перевірте вікно Steam для відстеження прогресу перевірки.
            Якщо вікно ще не з’явилося, будьте терплячі.
            `,
        confirmation: 'Я розумію'
    },
    dependencyStrings: {
        title: 'Список рядків залежностей',
        dependency: '{modName}-{versionNumber}',
        close: 'Закрити'
    },
    launchArguments: {
        title: 'Встановити власні аргументи запуску',
        someProvidedByDefault: 'Деякі аргументи надаються за замовчуванням:',
        moddedLabel: 'З модами:',
        availableAfterInstallingLoader: 'Ці аргументи стануть доступними після встановлення завантажувача модів.',
        vanillaLabel: 'Ванільний:',
        pleaseNote: `
            Зверніть увагу, що ці аргументи застосовуються до виконуваного файлу Steam.
            Будьте обережні при введенні власних аргументів запуску.
            `,
        placeholder: 'Введіть аргументи',
        updateArguments: 'Оновити аргументи запуску',
    },
    categorySelector: {
        selectCategory: 'Виберіть категорію',
        noCategoriesSelected: 'Категорії не вибрано',
    },
    importLocalMod: {
        title: 'Імпортувати мод із файлу',
        dialogTitle: 'Імпортувати локальний мод із файлу',
        actions: {
            selectFile: 'Вибрати файл',
            importLocalMod: 'Імпортувати локальний мод',
        },
        content: {
            instructToSelect: 'Будь ласка, виберіть zip або DLL для імпорту.',
            dataEntryInfo: `
            Zip-файли, що містять файл маніфесту, матимуть частину інформації заповненою автоматично.
            Якщо маніфест недоступний, інформацію доведеться вводити вручну.
            `,
            waitingForSelection: 'Очікування файлу. Це може зайняти хвилину.',
            form: {
                modName: {
                    label: 'Назва моду',
                    placeholder: 'Введіть назву моду',
                },
                modAuthor: {
                    label: 'Автор',
                    placeholder: 'Введіть ім’я автора',
                },
                description: {
                    label: 'Опис (необов’язково)',
                    placeholder: 'Введіть опис'
                },
                version: {
                    label: 'Версія',
                    majorLabel: 'Основна',
                    minorLabel: 'Мінорна',
                    patchLabel: 'Патч'
                }
            }
        },
        validationMessages: {
            modNameEmpty: 'Назва моду не може бути порожньою.',
            authorNameEmpty: 'Ім’я автора не може бути порожнім.',
            invalidVersion: 'Основна, мінорна та патч версії мають бути цілими числами більше 0.',
            nonNumericVersion: 'Основна, мінорна та патч версії мають бути числами.',
            noProfileSelected: 'Профіль не вибрано.'
        }
    },
    concerningPackage: {
        title: 'Переглянути {modName}',
        notFound: 'Цей мод спочатку був завантажений з Thunderstore, але більше не знаходиться на сайті.',
        whyRemoved: 'Моди можуть бути видалені на запит автора, через порушення правил або під час перевірки модераторами.',
        recommendation: 'Зазвичай рекомендується видаляти моди, які були видалені з Thunderstore.',
        exportWarning: 'Інші люди не зможуть імпортувати цей мод із експортованих профілів.',
        actions: {
            markSafe: 'Позначити версію як безпечну',
            remove: 'Видалити мод',
            review: 'Переглянути мод',
        }
    },
    gameRunning: {
        starting: '{gameName} запускається',
        launchingViaSteam: '{gameName} запускається через Steam',
        closeToContinue: 'Закрийте це повідомлення, щоб продовжити роботу з модами.',
        takingAWhile: 'Якщо це займає багато часу, ймовірно, через запуск Steam.',
        bePatient: 'Будь ласка, будьте терплячі та отримуйте задоволення!',
        close: 'Закрити',
    },
    error: {
        title: 'Помилка',
        suggestion: 'Пропозиція',
        close: 'Закрити',
    },
    disableMod: {
        title: 'Вимкнення {modName}',
        dependantsWarning: 'Інші моди залежать від цього моду. Виберіть {disableAllAction}, щоб вимкнути залежні моди, інакше вони можуть викликати помилки.',
        modsToBeDisabled: 'Моди, які будуть вимкнені',
        actions: {
            disableAll: 'Вимкнути всі',
            disableAllRecommended: 'Вимкнути всі (рекомендовано)',
            disableOnly: 'Вимкнути лише {modName}',
        }
    },
    uninstallMod: {
        title: 'Видалення {modName}',
        dependantsWarning: 'Інші моди залежать від цього моду. Виберіть {uninstallAllAction}, щоб видалити залежні моди, інакше вони можуть викликати помилки.',
        modsToBeUninstalled: 'Моди, які будуть видалені',
        actions: {
            uninstallAll: 'Видалити всі',
            uninstallAllRecommended: 'Видалити всі (рекомендовано)',
            uninstallOnly: 'Видалити лише {modName}',
        }
    },
    associatedMods: {
        title: 'Моди, пов’язані з {modName}',
        dependencies: 'Залежності',
        dependants: 'Залежні',
        none: 'У цього моду немає залежностей або залежних модів.',
        done: 'Готово',
    },
    codeExport: {
        title: 'Профіль експортовано',
        description: 'Ваш код скопійовано до буфера обміну, але його також можна скопіювати вручну нижче:',
        done: 'Готово',
        copied: 'Скопійовано до буфера обміну',
    },
    downloadProgress: {
        states: {
            downloading: 'Завантаження {modName}',
            installing: 'Встановлення {modName}',
        },
        complete: 'Завантаження завершено',
        close: 'Закрити',
        downloadProgress: 'Завантаження: {progress}% з {totalSize}',
        installProgress: 'Встановлення: {progress}%',
        extractionProgress: 'Розпакування: {progress}% з {totalSize}',
        waitingForDownload: 'Встановлення: очікування завершення завантаження',
    },
    downloadModVersionSelect: {
        title: 'Виберіть версію {modName} для завантаження',
        content: {
            recommendedDisclaimer: 'Рекомендується вибирати останню версію всіх модів.',
            outdatedModsAdvice: 'Використання застарілих версій може спричинити проблеми.',
        },
        tags: {
            select: 'Ви повинні вибрати версію',
            recommended: '{version} — рекомендована версія',
            latest: '{version} — остання версія',
            outdated: '{version} — застаріла версія'
        },
        download: 'Завантажити із залежностями',
    },
    updateAllInstalledMods: {
        noModsToUpdate: {
            title: 'Немає модів для оновлення',
            content: 'Або всі встановлені моди актуальні, або немає встановлених модів.',
            close: 'Закрити',
        },
        hasModsToUpdate: {
            title: 'Оновити всі встановлені моди',
            content: {
                willBeUpdated: 'Усі встановлені моди будуть оновлені до останніх версій.',
                missingDependenciesInstalled: 'Будь-які відсутні залежності будуть встановлені.',
                whatWillHappen: 'Наступні моди будуть завантажені та встановлені:',
                modUpdatedTo: '{modName} буде оновлено до: {version}',
            },
            updateAll: 'Оновити всі',
        }
    },
    launchType: {
        title: 'Встановити поведінку запуску',
        auto: {
            NATIVE: 'Ваша гра буде запущена з опцією «Нативний»',
            PROTON: 'Ваша гра буде запущена з опцією «Proton»',
        },
        native: {
            unsureWrapperArgsPresent: 'Не вдалося визначити, чи встановлені необхідні аргументи обгортки.',
            addArgumentsInfo: 'Якщо ви ще не зробили це вручну, додайте наступні аргументи запуску до властивостей гри в Steam:',
        },
        actions: {
            copyLaunchArgs: 'Скопіювати аргументи запуску',
            update: 'Оновити'
        }
    },
    modFilter: {
        title: 'Фільтрувати категорії модів',
        languageDisclaimer: 'Категорії надаються Thunderstore і не можуть бути перекладені.',
        selectors: {
            atLeastOneCategory: 'Моди повинні містити принаймні одну з цих категорій',
            allCategories: 'Моди повинні містити всі ці категорії',
            noneCategories: 'Моди не можуть містити жодну з цих категорій'
        },
        allowNsfw: 'Дозволити NSFW (потенційно відвертий контент) моди',
        showDeprecated: 'Показувати застарілі моди',
        apply: 'Застосувати фільтри'
    },
    sort: {
        title: 'Змінити порядок сортування модів',
        sortBehaviour: 'Поведінка сортування',
        sortDirection: 'Напрямок сортування',
        close: 'Закрити',
    },
    createProfile: {
        title: 'Створити профіль',
        description: 'Цей профіль зберігатиме свої моди незалежно від інших профілів.',
        tagStates: {
            required: 'Ви повинні ввести назву профілю',
            valid: '«{profileName}» — дійсна назва профілю',
            error: '«{profileName}» вже використовується або містить недопустимі символи'
        },
        actions: {
            create: 'Створити'
        }
    },
    deleteProfile: {
        title: 'Видалити профіль',
        content: {
            resultingAction: 'Це видалить усі моди та їхні файли конфігурації, встановлені в цьому профілі.',
            preventAction: 'Якщо це сталося випадково, натисніть затемнену область або хрестик у верхньому правому куті.',
            confirmation: 'Ви впевнені, що хочете видалити цей профіль?',
        },
        actions: {
            delete: 'Видалити профіль',
        }
    },
    renameProfile: {
        title: 'Перейменувати профіль',
        content: 'Цей профіль зберігатиме свої моди незалежно від інших профілів.',
        actions: {
            rename: 'Перейменувати',
        },
        tagStates: {
            required: 'Ви повинні ввести назву профілю',
            valid: '«{profileName}» — дійсна назва профілю',
            error: '«{profileName}» вже використовується або містить недопустимі символи'
        },
    },
    importProfile: {
        dialogTitle: 'Імпортувати профіль',
        dialogButton: 'Імпортувати',
        states: {
            fileCodeSelection: {
                title: 'Як ви імпортуєте профіль?',
                actions: {
                    fromFile: 'З файлу',
                    fromCode: 'З коду'
                }
            },
            fromFile: {
                title: 'Завантаження файлу',
                content: 'З’явиться вікно вибору файлу. Після вибору профілю це може зайняти кілька моментів.',
            },
            importCode: {
                title: 'Введіть код профілю',
                enterCodePlaceholder: 'Введіть код профілю',
                tagStates: {
                    invalid: 'Недійсний код, перевірте на помилки',
                },
                actions: {
                    loading: 'Завантаження',
                    proceed: 'Продовжити'
                }
            },
            refresh: {
                title: 'Оновлення онлайн-списку модів',
                content: {
                    description: `
                    Деякі пакети в профілі не розпізнаються менеджером модів.
                    Оновлення онлайн-списку модів може вирішити проблему. Будь ласка, зачекайте.
                    `,
                    waitingForModDownloads: 'Очікування завершення завантажень модів перед оновленням онлайн-списку модів',
                }
            },
            reviewImport: {
                title: 'Пакети для встановлення',
                content: {
                    notFoundDisclaimer: 'Ці пакети в профілі не знайдено на Thunderstore і не будуть встановлені:',
                    ensureCorrectProfile: 'Переконайтеся, що профіль призначений для поточної вибраної гри.',
                    packagesWillBeInstalled: 'Ці пакети будуть встановлені:',
                },
                actions: {
                    acknowledgement: 'Я розумію, що деякі моди не будуть імпортовані',
                    proceed: 'Імпортувати'
                }
            },
            willImportOrUpdate: {
                title: 'Ви збираєтеся оновити існуючий профіль чи створити новий?',
                actions: {
                    newProfile: 'Імпортувати новий профіль',
                    existingProfile: 'Оновити існуючий профіль',
                }
            },
            addProfile: {
                title: 'Імпортувати профіль',
                content: {
                    create: {
                        description: 'Цей профіль зберігатиме свої моди незалежно від інших профілів.'
                    },
                    update: {
                        contentsWillBeOverwritten: 'Увесь вміст профілю буде перезаписано вмістом коду/файлу.',
                        selectProfile: 'Виберіть профіль нижче:'
                    }
                },
                tagStates: {
                    required: 'Ви повинні ввести назву профілю',
                    valid: '«{profileName}» — дійсна назва профілю',
                    error: '«{profileName}» вже використовується або містить недопустимі символи'
                },
                actions: {
                    create: 'Створити',
                    update: 'Оновити профіль: {profileName}'
                }
            },
            importInProgress: {
                title: {
                    downloadingMods: 'Завантаження модів: {progress}%',
                    downloadingModsWithGoal: `Завантаження модів: {progress}% з {totalSize}`,
                    cleaningUp: 'Очищення',
                    applyChanges: 'Застосування змін до оновленого профілю',
                    copyingModsToProfile: 'Копіювання модів до профілю: {progress}%',
                    copyingConfigsToProfile: 'Копіювання конфігів до профілю: {progress}%'

                },
                content: {
                    waitMessage: 'Це може зайняти певний час, оскільки файли завантажуються, розпаковуються та копіюються.',
                    doNotClose: 'Будь ласка, не закривайте {appName}.'
                }
            }
        }
    },
    platform: {
        header: "Який магазин керує вашою грою?",
        selectAction: "Вибрати платформу",
    },
    settingsLoader: {
        managerProblem: 'Це проблема самого менеджера модів. Якщо доступна новіша версія менеджера, спробуйте встановити її.',
        loadFailed: 'Не вдалося завантажити локальні налаштування користувача. Ви можете використати кнопку нижче, щоб скинути налаштування, але зверніть увагу, що всі налаштування для всіх ігор будуть втрачені, і це незворотно.',
        resetAction: 'Скинути налаштування',
        resetFailed: 'Не вдалося скинути налаштування. Ви все ще можете спробувати скинути налаштування вручну, дотримуючись цих {instructionsLink}.',
        instructionsLinkText: 'інструкцій',
        resetDidNotHelp: 'Локально збережені налаштування було скинуто, але це не вирішило проблему із завантаженням налаштувань. Якщо доступна новіша версія менеджера, спробуйте встановити її.'
    },
    actions: {
        close: 'Закрити',
    },
}
