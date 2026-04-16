import React, { useEffect } from 'react';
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
import { NotificationProvider } from './src/context/NotificationContext';
import { getUserId } from './src/utils/authWrapper';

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

// AppContent is a separate component so that useNotifications (which calls
// useNotificationFeed internally) runs inside the NotificationProvider tree.
function AppContent() {
  // Current setup uses a null placeholder while auth is under development.
  // TODO: Replace null with actual userId to enable reactive token sync.
  useNotifications(null);

  useEffect(() => {
    console.log('[App] authWrapper userId:', getUserId());
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <UserProvider>
      <CompletedEventProvider>
      <GlobalEventProvider>
      <PostProvider>
          <NotificationProvider>
            <AppContent />
          </NotificationProvider>
      </PostProvider>
      </GlobalEventProvider>
      </CompletedEventProvider>
    </UserProvider>
  );
}