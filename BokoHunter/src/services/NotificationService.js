import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const configureAndroidChannels = async () => {
  if (Platform.OS !== 'android') return;

  await Notifications.setNotificationChannelAsync('alerts', {
    name: 'Boko Alerts',
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: '#FF231F7C',
  });
};