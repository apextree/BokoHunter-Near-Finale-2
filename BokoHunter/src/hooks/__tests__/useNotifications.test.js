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

describe('Notification Triggers – useNotifications', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        registerForPushNotificationsAsync.mockResolvedValue('ExponentPushToken[test]');
    });

    // ─── Trigger: Mount ───
    describe('mount triggers', () => {
        it('triggers Android channel configuration on mount', () => {
            renderHook(() => useNotifications(null));
            expect(configureAndroidChannels).toHaveBeenCalledTimes(1);
        });

        it('triggers push token registration on mount', () => {
            renderHook(() => useNotifications(null));
            expect(registerForPushNotificationsAsync).toHaveBeenCalledTimes(1);
        });
    });

    // ─── Trigger: Cleanup ───
    describe('cleanup triggers', () => {
        it('triggers listener removal on unmount', () => {
            const removeForeground = jest.fn();
            const removeResponse = jest.fn();
            Notifications.addNotificationReceivedListener.mockReturnValue({ remove: removeForeground });
            Notifications.addNotificationResponseReceivedListener.mockReturnValue({ remove: removeResponse });

            const { unmount } = renderHook(() => useNotifications(null));
            unmount();

            expect(removeForeground).toHaveBeenCalled();
            expect(removeResponse).toHaveBeenCalled();
        });
    });
