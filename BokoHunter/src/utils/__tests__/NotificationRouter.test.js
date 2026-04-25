import { handleNotificationTap } from '../NotificationRouter';
import { navigate } from '../NavigationRef';

jest.mock('../NavigationRef', () => ({
  navigate: jest.fn(),
  navigateWhenReady: jest.fn(),
}));
