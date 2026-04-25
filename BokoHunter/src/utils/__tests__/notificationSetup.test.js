import { registerForPushNotificationsAsync } from '../notificationSetup';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { checkPermissions } from '../../services/NotificationService';

jest.mock('expo-notifications', () => ({
  getExpoPushTokenAsync: jest.fn(),
}));

jest.mock('expo-device', () => ({
  isDevice: true,
}));

jest.mock('expo-constants', () => ({
  __esModule: true,
  default: {
    expoConfig: {
      extra: { eas: { projectId: 'test-project-id' } },
    },
  },
}));

jest.mock('../../services/NotificationService', () => ({
  checkPermissions: jest.fn(),
}));
