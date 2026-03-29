import React from 'react';
import { LogBox } from 'react-native'; // ADDED-Nojan
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications'; // ADDED-Nojan
import { useNotifications } from './src/hooks/useNotifications'; // ADDED-Nojan
import RootNavigator from './src/app/navigation/RootNavigation';
import { navigationRef } from './src/utils/NavigationRef';
import { UserProvider } from './src/context/UserContext';
import { CompletedEventProvider } from './src/context/CompletedEventContext';
import { PostProvider } from './src/context/PostContext';
import {GlobalEventProvider} from './src/context/GlobalEventContext';

const Tab = createBottomTabNavigator(); 

// Ignore SDK noise (ADDED) - Nojan
LogBox.ignoreLogs(['expo-notifications']);

// Global configuration for notifications (ADDED) -Nojan
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  // Calls useNotifications from hooks (ADDED)
  // Current setup uses a null placeholder to prevent database errors and unauthorized sync attempts while the authentication system is under development.
  // TODO: Replace null with actual userId to enable reactive token sync.
  const expoPushToken = useNotifications(null);

  return (
    <UserProvider>
      <CompletedEventProvider>
      <GlobalEventProvider>
      <PostProvider>
          <NavigationContainer ref={navigationRef}>
            <RootNavigator />
          </NavigationContainer>
      </PostProvider>
      </GlobalEventProvider>
      </CompletedEventProvider>
    </UserProvider>
  );
}