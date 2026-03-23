/**
 * @format
 */

import codePush from '@code-push-next/react-native-code-push';
import { Alert, AppState } from 'react-native';
import { Navigation } from 'react-native-navigation';
import { registerScreens } from './src/navigation/registerScreens';
import { HOME_SCREEN } from './src/navigation/screenNames';

registerScreens();

const CODEPUSH_RESUME_THROTTLE_MS = 30 * 1000;

const debugAlert = (reason, msg, title = 'CodePush') => {
  console.warn(`[CodePush] [${reason}] ${msg}`);
  Alert.alert(title, `[${reason}] ${msg}`);
};

let appState = AppState.currentState;
let isSyncing = false;
let lastSyncAt = 0;
let lastResumeSyncAt = 0;
let hasHandledLaunch = false;

const syncCodePush = reason => {
  const now = Date.now();
  const throttleAt = reason === 'resume' ? lastResumeSyncAt : lastSyncAt;

  if (isSyncing || now - throttleAt < CODEPUSH_RESUME_THROTTLE_MS) {
    console.warn(`[CodePush] [${reason}] skipped syncing=${isSyncing} throttle=${now - throttleAt < CODEPUSH_RESUME_THROTTLE_MS}`);
    return;
  }

  console.warn(`[CodePush] [${reason}] starting sync`);
  isSyncing = true;
  lastSyncAt = now;
  if (reason === 'resume') lastResumeSyncAt = now;

  codePush
    .sync(
      {
        installMode: codePush.InstallMode.IMMEDIATE,
        mandatoryInstallMode: codePush.InstallMode.IMMEDIATE,
      },
      syncStatus => {
        switch (syncStatus) {
          case codePush.SyncStatus.CHECKING_FOR_UPDATE:
            debugAlert(reason, 'Checking for update…');
            break;
          case codePush.SyncStatus.DOWNLOADING_PACKAGE:
            debugAlert(reason, 'Downloading update…');
            break;
          case codePush.SyncStatus.INSTALLING_UPDATE:
            debugAlert(reason, 'Installing update…');
            break;
          case codePush.SyncStatus.UP_TO_DATE:
            debugAlert(reason, 'Up to date.');
            break;
          case codePush.SyncStatus.UPDATE_INSTALLED:
            debugAlert(reason, 'Update installed — restarting…');
            break;
          default:
            break;
        }
      },
    )
    .catch(error => {
      debugAlert(reason, error?.message ?? String(error), 'CodePush Error');
    })
    .finally(() => {
      isSyncing = false;
    });
};

// Drive launch and resume syncs off AppState so they fire when the app is
// genuinely visible, regardless of when the JS module was loaded.
AppState.addEventListener('change', nextAppState => {
  console.warn(`[App] AppState ${appState} → ${nextAppState}`);
  const isResuming =
    /inactive|background/.test(appState) && nextAppState === 'active';
  appState = nextAppState;

  if (nextAppState === 'active' && !hasHandledLaunch) {
    hasHandledLaunch = true;
    syncCodePush('launch');
  } else if (isResuming) {
    syncCodePush('resume');
  }
});

// Handle the case where the module loads while already active
// (no prewarming — direct cold start).
console.warn(`[App] module loaded, AppState=${AppState.currentState}`);
if (AppState.currentState === 'active') {
  hasHandledLaunch = true;
  syncCodePush('launch');
}

Navigation.events().registerAppLaunchedListener(() => {
  console.warn('[App] registerAppLaunchedListener fired');
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: HOME_SCREEN,
            },
          },
        ],
      },
    },
  });
});
