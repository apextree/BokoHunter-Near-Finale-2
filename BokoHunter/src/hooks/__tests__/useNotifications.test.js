import { renderHook, waitFor } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';
import { useNotifications } from '../useNotifications';
import { registerForPushNotificationsAsync } from '../../utils/notificationSetup';
import { configureAndroidChannels } from '../../services/NotificationService';
import { savePushToken } from '../../services/UserService';
import { handleNotificationTap } from '../../utils/NotificationRouter';

// ─── Mocks ───
jest.mock('expo-notifications', () => ({
    addNotificationReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
    addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
}));

jest.mock('../../utils/notificationSetup', () => ({
    registerForPushNotificationsAsync: jest.fn(),
}));

jest.mock('../../services/NotificationService', () => ({
    configureAndroidChannels: jest.fn(),
}));

jest.mock('../../services/UserService', () => ({
    savePushToken: jest.fn(),
}));

jest.mock('../../utils/NotificationRouter', () => ({
    handleNotificationTap: jest.fn(),
}));