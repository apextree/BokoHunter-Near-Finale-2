import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { checkPermissions } from '../services/NotificationService';

export async function registerForPushNotificationsAsync() {
  // Device check (emulator or real device)
  if (!Device.isDevice) {
    throw new Error('Must use physical device for Push Notifications');
  }

  return null;
}