import { handleNotificationTap } from '../NotificationRouter';
import { navigate } from '../NavigationRef';

jest.mock('../NavigationRef', () => ({
  navigate: jest.fn(),
  navigateWhenReady: jest.fn(),
}));

const buildResponse = (data) => ({
  notification: {
    request: {
      content: { data },
    },
  },
});

describe('NotificationRouter — handleNotificationTap', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
});
