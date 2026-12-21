import { StorePlatform } from '../platform/StorePlatform';

export type RunConfiguration = {
  gameIdentifier: string;
  name: string;
  platform: StorePlatform;
  launchesModded: boolean;
  additionalLaunchArgs: string;
  directExecutableLaunch: boolean;
  overrideExecutablePath: string;
};
