import { navigate, navigateWhenReady } from './NavigationRef';

const routeStrategies = {
  'GO_TO_MAP': () => navigate('Map'),
  'GO_TO_FEED': () => navigate('Feed'),
  'GO_TO_REWARDS': () => navigate('Rewards'),
  'GO_TO_PROFILE': () => navigate('Profile'),
  'GO_TO_CAMERA': () => navigate('Camera'),
  'GO_TO_EVENT': () => navigate('Alerts'),
};


export const handleNotificationTap = (response) => {
  const data = response?.notification?.request?.content?.data;
  const type = data?.type;

  console.log(`[NotificationRouter] User tapped notification type: ${type}`);

  const executeStrategy = routeStrategies[type];

  if (executeStrategy) {
    executeStrategy();
  } else {
    console.warn(`[NotificationRouter] No strategy for: ${type}. Defaulting to Feed.`);
    navigate('Feed'); // Safety fallback
  }
};

/**
 * Same routing logic as handleNotificationTap but uses navigateWhenReady.
 * Call this on cold boot (killed-state) where the navigation tree may not
 * be mounted yet at the time the response is available.
 */
export const handleKilledStateTap = (response) => {
  const data = response?.notification?.request?.content?.data;
  const type = data?.type;

  console.log(`[NotificationRouter] Killed-state tap detected. Type: ${type}`);

  const killedStateStrategies = {
    'GO_TO_MAP':     () => navigateWhenReady('Map'),
    'GO_TO_FEED':    () => navigateWhenReady('Feed'),
    'GO_TO_REWARDS': () => navigateWhenReady('Rewards'),
    'GO_TO_PROFILE': () => navigateWhenReady('Profile'),
    'GO_TO_CAMERA':  () => navigateWhenReady('Camera'),
    'GO_TO_EVENT':   () => navigateWhenReady('Alerts'),
  };

  const executeStrategy = killedStateStrategies[type];

  if (executeStrategy) {
    executeStrategy();
  } else {
    console.warn(`[NotificationRouter] No killed-state strategy for: ${type}. Defaulting to Feed.`);
    navigateWhenReady('Feed');
  }
};