import { BannerMessageFormat } from '../../base/banners/BannerMessageFormat';

export const BannerTranslation: BannerMessageFormat = {
    concerningPackage: {
        text: 'Ai mod-uri care nu mai pot fi găsite pe Thunderstore.',
        action: 'Apasă aici pentru a revizui pachetele.',
    },
    managerUpdate: {
        title: '{appName} are o actualizare disponibilă.',
        linkText: 'Apasă aici pentru a deschide pagina de descărcări.',
    },
    modListUpdate: {
        error: 'A eșuat actualizarea listei de mod-uri.',
        viewDetails: 'Vezi detaliile erorii',
        willKeepTrying: 'Managerul va continua să încerce actualizarea listei de mod-uri în fundal.',
        errorOccurred: 'A apărut o eroare în timpul actualizării listei de mod-uri din Thunderstore.',
        blockedByDownloads: 'Totuși, lista de mod-uri nu poate fi actualizată în timp ce sunt descărcate mod-uri în fundal.',
        waitForDownloads: 'Te rugăm să aștepți până ce descărcările se termină înainte de a continua.',
        retryPrompt: 'A apărut o eroare în timpul actualizării listei de mod-uri din Thunderstore. Dorești să {retryAction}?',
        retryAction: 'încerci încă o dată',
    },
    updatableMods: {
        text: `
        Ai {numberOfModsWithUpdates} mod cu o actualizare disponibilă. |
        Ai {numberOfModsWithUpdates} mod-uri cu o actualizare disponibilă.
        `,
        updateAction: 'Actualizează toate?',
    }
}
