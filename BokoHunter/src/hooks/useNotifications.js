import { useEffect, useRef, useState } from 'react';
import * as Notifications from 'expo-notifications';
import { registerForPushNotificationsAsync } from '../utils/notificationSetup';
import { configureAndroidChannels } from '../services/NotificationService';

export const useNotifications = () => {
  const [token, setToken] = useState(null);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Calls service to handle Android OS setup (from NotificationService.js)
    configureAndroidChannels();

    // Fetch the token
    registerForPushNotificationsAsync()
      .then(t => {
        setToken(t);
        console.log("Successfully grabbed token:", t);
      })
      .catch(err => console.error("Registration failed:", err));
  }, []);

  return token;
};