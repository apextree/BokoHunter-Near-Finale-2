import { navigate } from './NavigationRef';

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