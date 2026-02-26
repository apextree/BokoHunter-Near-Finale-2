import { useEffect, useRef, useState } from 'react';
import * as Notifications from 'expo-notifications';
import { registerForPushNotificationsAsync } from '../utils/notificationSetup';
import { configureAndroidChannels } from '../services/NotificationService';
import { savePushToken } from '../services/NotificationService';
import { handleNotificationTap } from '../utils/NotificationRouter';

export const useNotifications = (userId) => {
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
        
        // Only sync if we have both the token and a logged-in user
        if (userId && t) {
          savePushToken(userId, t);
        }
      })
      .catch(err => console.error("Registration failed:", err));

    // Foreground Listener
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log('Foreground Arrival:', notification.request.content.title);
    });

    // Response Listener
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const data = response.notification.request.content.data;
      console.log('User Tapped with Data:', data);
      handleNotificationTap(response);
    });

    return () => {
      notificationListener.current?.remove()
      responseListener.current?.remove();
    };
  }, [userId]); // Reacts automatically when user logs in

  return token;
};