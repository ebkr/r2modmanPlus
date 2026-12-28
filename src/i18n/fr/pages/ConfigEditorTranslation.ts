import { ConfigEditorMessageFormat } from '../../base/pages/ConfigEditorMessageFormat';

export const ConfigEditorTranslation: ConfigEditorMessageFormat = {
    hero: {
        title: 'Éditeur de configuration',
        subtitle: 'Sélectionner un fichier de configuration à modifier'
    },
    warning: {
        content: 'Les fichiers de configuration sont générés après avoir lancé le jeu, avec le mod installé, au moins une fois.'
    },
    loading: 'Recherche des fichiers de configuration',
    actions: {
        delete: 'Supprimer',
        editConfig: 'Modifier la configuration',
        openFile: 'Ouvrir le fichier',
        search: {
            label: 'Recherche',
            placeholder: 'Rechercher un fichier de configuration',
        },
        sort: {
            label: 'Trier'
        }
    },
    editConfig: {
        actions: {
            cancel: 'Annuler',
            save: 'Enregistrer',
            showMore: 'Afficher plus',
            showLess: 'Afficher moins',
            undo: 'Annuler la modification'
        },
        sections: 'Sections',
        hiddenCount: '(1 masquée) | ({count} masquées)',
        selectOption: 'Sélectionnez une option',
        searchPlaceholder: 'Rechercher des entrées',
        unsavedChanges: 'Modifications non enregistrées',
        noResults: 'Aucune entrée ne correspond à vos filtres',
        subtitle: 'Modification du fichier de configuration'
    }
};
