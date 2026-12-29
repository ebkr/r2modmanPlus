import { beforeEach, describe, expect, test, vi } from 'vitest';
import { nextTick, reactive } from 'vue';
import SortingStyle from '../../../../../src/model/enums/SortingStyle';
import { SortDirection } from '../../../../../src/model/real_enums/sort/SortDirection';
import ThunderstoreMod from '../../../../../src/model/ThunderstoreMod';

function createMod(name: string, options: {deprecated?: boolean, pinned?: boolean} = {}): ThunderstoreMod {
    const mod = new ThunderstoreMod();
    mod.setName(name);
    mod.setFullName(`Team-${name}`);
    mod.setOwner('Team');
    mod.setDeprecatedStatus(options.deprecated ?? false);
    mod.setPinnedStatus(options.pinned ?? false);
    return mod;
}

// In the default order: pinned mods first, deprecated mods last.
const MODS = [
    createMod('Pinned', {pinned: true}),
    createMod('Other'),
    createMod('SecondTrending'),
    createMod('FirstTrending'),
    createMod('DeprecatedTrending', {deprecated: true}),
    createMod('DeprecatedOther', {deprecated: true}),
];

const TRENDING = new Map([
    ['Team-DeprecatedTrending', 0],
    ['Team-FirstTrending', 1],
    ['Team-SecondTrending', 2],
]);

const EXPECTED = ['Pinned', 'FirstTrending', 'SecondTrending', 'Other', 'DeprecatedTrending', 'DeprecatedOther'];

async function getSortedNames(sortBehaviour: string, sortDirection: string = SortDirection.STANDARD): Promise<string[]> {
    const state = reactive({
        modFilters: {
            allowNsfw: false,
            selectedCategoriesCompareOne: [],
            selectedCategoriesCompareAll: [],
            selectedCategoriesToExclude: [],
            showDeprecatedPackages: true,
            sortDirection,
            sortBehaviour,
        },
        tsMods: {
            mods: MODS,
            deprecated: new Map(MODS.map((mod) => [mod.getFullName(), mod.isDeprecated()])),
            sortTrending: TRENDING,
            sortNewAndTrending: TRENDING,
        },
    });
    const { provideStoreImplementation } = await import('../../../../../src/providers/generic/store/StoreProvider');
    provideStoreImplementation(() => ({state}) as any);
    const { useModFiltersComposable } = await import('../../../../../src/components/composables/ModFiltersComposable');
    await nextTick();
    return useModFiltersComposable().filteredMods.value.map((mod) => mod.getName());
}

describe('ModFiltersComposable trending sorts', () => {
    // The composable reads the store when it's first imported.
    beforeEach(() => {
        vi.resetModules();
    });

    test.each([SortingStyle.TRENDING, SortingStyle.NEW_AND_TRENDING])('%s places deprecated mods last', async (sortBehaviour) => {
        expect(await getSortedNames(sortBehaviour)).toEqual(EXPECTED);
    });

    test('Reversed direction reverses the whole list', async () => {
        expect(await getSortedNames(SortingStyle.TRENDING, SortDirection.REVERSE)).toEqual([...EXPECTED].reverse());
    });
});
