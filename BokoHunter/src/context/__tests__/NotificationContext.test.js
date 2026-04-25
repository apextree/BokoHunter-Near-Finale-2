import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationProvider, useNotificationFeed } from '../NotificationContext';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

const STORAGE_KEY = '@notification_feed';

const wrapper = ({ children }) => (
  <NotificationProvider>{children}</NotificationProvider>
);

describe('NotificationContext — addNotification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    AsyncStorage.getItem.mockResolvedValue(null);
    AsyncStorage.setItem.mockResolvedValue(undefined);
  });

  it('prepends the most recently added notification to the feed', async () => {
    const { result } = renderHook(() => useNotificationFeed(), { wrapper });

    await waitFor(() => expect(AsyncStorage.getItem).toHaveBeenCalled());

    act(() => {
      result.current.addNotification({ title: 'A', body: 'first', data: {} });
    });
    act(() => {
      result.current.addNotification({ title: 'B', body: 'second', data: {} });
    });

    expect(result.current.notifications).toHaveLength(2);
    expect(result.current.notifications[0].title).toBe('B');
    expect(result.current.notifications[1].title).toBe('A');
  });
});
