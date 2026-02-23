import React from 'react';
import { LogBox } from 'react-native'; // ADDED-Nojan
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications'; // ADDED-Nojan

import RootNavigator from './src/app/navigation/RootNavigation';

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
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}