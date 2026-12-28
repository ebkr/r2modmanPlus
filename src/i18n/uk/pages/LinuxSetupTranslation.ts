import { LinuxSetupMessageFormat } from '../../base/pages/LinuxSetupMessageFormat';

export const LinuxSetupTranslation: LinuxSetupMessageFormat = {
    hero: {
        title: 'Початок роботи на {platformName}',
        subtitle: 'Налаштуймо гру належним чином'
    },
    flatpakWarning: {
        existingArguments: 'Схоже, раніше ти вже налаштовував параметри запуску.',
        notice: 'Версія {appName} у форматі Flatpak тепер використовує інший скрипт-обгортку.',
        mustUpdate: 'Необхідно оновити параметри запуску, щоб забезпечити сумісність із новим скриптом.'
    },
    instructions: {
        intro: 'Щоб запустити {gameName} на Linux, спочатку потрібно правильно налаштувати параметри запуску гри в Steam.',
        whyNeeded: 'Це необхідно через особливості роботи механізму впровадження BepInEx в Unix-подібних системах.',
        copyInstruction: 'Скопіюй і встав наведений нижче текст у параметри запуску {gameName}:'
    },
    actions: {
        copy: 'Копіювати в буфер обміну',
        copied: 'Скопійовано!',
        continue: 'Продовжити'
    }
};
