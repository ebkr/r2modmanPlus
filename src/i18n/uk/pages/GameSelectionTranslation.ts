import {GameSelectionMessageFormat} from "../../base/pages/GameSelectionMessageFormat";

export const GameSelectionTranslation: GameSelectionMessageFormat = {
    pageTitle: {
        title: {
            game: 'Вибір гри',
            server: 'Вибір сервера',
        },
        subtitle: {
            game: 'Для якої гри ти хочеш керувати модифікаціями?',
            server: 'Для якого виділеного сервера ти хочеш керувати модифікаціями?',
        }
    },
    migrationNotice: {
        requiresUpdate: 'Було оновлено менеджер, тому необхідно виконати додаткові фонові операції.',
        actionsDisabled: 'Вибір гри недоступний, доки ці операції не будуть завершені.',
    },
    tabs: {
        game: 'Гра',
        server: 'Сервер'
    },
    noResults: {
        empty: {
            game: 'Не знайдено ігор за запитом "{filterText}"',
            server: 'Не знайдено серверів за запитом "{filterText}"',
        },
        title: 'Не знайшов те, що шукаєш?',
        suggestion: 'Спробуй ввести іншу назву гри або ключове слово. Можливо, ця гра ще не підтримується.',
    },
    actions: {
        select: {
            game: 'Вибрати гру',
            server: 'Вибрати сервер'
        },
        setAsDefault: 'Встановити за замовчуванням',
        request: {
            game: 'Запропонувати додати гру',
            server: 'Запропонувати додати сервер',
        }
    },
    filter: {
        placeholder: {
            game: 'Пошук гри',
            server: 'Пошук сервера',
        }
    },
    cardView: {
        imageAltText: 'Зображення гри',
        newBadge: 'Нове',
        sections: {
            favourites: 'Обране',
            games: 'Ігри',
            servers: 'Сервери',
            newlyAdded: {
                games: 'Нові ігри',
                servers: 'Нові сервери',
            },
            searchResults: 'Результати пошуку',
            hiddenGames: 'Приховані ігри',
            hiddenGamesNotice: 'Ці ігри більше не підтримуються.',
        }
    },
    ecosystemUpdate: {
        updating: 'Оновлення списку ігор',
        upToDate: 'У тебе найновіший список ігор',
        failed: 'Не вдалося оновити список ігор',
        retry: 'Повторити оновлення списку ігор',
    },
    loading: 'Підготовка списку ігор',
}
