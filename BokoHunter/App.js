import React from 'react';
import { LogBox } from 'react-native'; // ADDED-Nojan
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications'; // ADDED-Nojan
import { useNotifications } from './src/hooks/useNotifications'; // ADDED-Nojan
import RootNavigator from './src/app/navigation/RootNavigation';
import { UserProvider } from './src/context/UserContext';
import { PastEventProvider } from './src/context/PastEventContext';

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
  const expoPushToken = useNotifications();

  return (
    <UserProvider>
      <PastEventProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </PastEventProvider>
    </UserProvider>
  );
}