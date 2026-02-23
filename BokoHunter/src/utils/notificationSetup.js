import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { checkPermissions } from '../services/NotificationService';

export async function registerForPushNotificationsAsync() {
  // Device check (emulator or real device)
  if (!Device.isDevice) {
    throw new Error('Must use physical device for Push Notifications');
  }

  // Permission Check
  const isGranted = await checkPermissions();
  if (!isGranted) {
    throw new Error('Notification permission not granted');
  }

  // Token Retrieval
  const projectId = Constants?.expoConfig?.extra?.eas?.projectId;
  if (!projectId) throw new Error('Project ID missing in app.json');

  const token = (await Notifications.getExpoPushTokenAsync({ projectId })).data;
  return token;
}