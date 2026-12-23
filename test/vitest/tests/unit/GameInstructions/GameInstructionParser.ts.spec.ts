import GameManager from "../../../../../src/model/game/GameManager";
import Profile from "../../../../../src/model/Profile";
import GameInstructionParser from "../../../../../src/r2mm/launching/instructions/GameInstructionParser";
import { DynamicGameInstruction } from "../../../../../src/r2mm/launching/instructions/DynamicGameInstruction";
import { describe, test, expect, afterEach, vi } from 'vitest';

const game = GameManager.findByFolderName("RiskOfRain2")!;
const profile = new Profile("Default");

describe("GameInstructionParser.parse", () => {

    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("Inserts resolved values containing dollar signs literally", async () => {
        const profilePath = "D:\\Mod$$Data\\$&\\$'\\profiles\\Default";
        vi.spyOn(profile, "getProfilePath").mockReturnValue(profilePath);

        const actual = await GameInstructionParser.parse(
            `--doorstop-target "${DynamicGameInstruction.PROFILE_DIRECTORY}" --flag`,
            game,
            profile
        );

        expect(actual).toStrictEqual(`--doorstop-target "${profilePath}" --flag`);
    });
});
