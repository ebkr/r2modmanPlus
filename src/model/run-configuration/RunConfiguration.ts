import { Platform } from '../schema/ThunderstoreSchema';

export type RunConfiguration = {
  id: string;
  gameIdentifier: string;
  name: string;
  platform: Platform;
  launchesModded: boolean;
  additionalLaunchArgs: string;
  directExecutableLaunch: boolean;
  overrideExecutablePath: string | null;
  instanceCount: number;
  instanceDelayMs: number;
};
