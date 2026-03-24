import { useEffect, useRef, useState } from 'react';
import * as Notifications from 'expo-notifications';
import { registerForPushNotificationsAsync } from '../utils/notificationSetup';
import { configureAndroidChannels } from '../services/NotificationService';
import { savePushToken } from '../services/UserService';
import { handleNotificationTap } from '../utils/NotificationRouter';
import { useNotificationFeed } from '../context/NotificationContext';

export const useNotifications = (userId) => {
  const [token, setToken] = useState(null);
  const notificationListener = useRef();
  const responseListener = useRef();
  const { addNotification } = useNotificationFeed();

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

    // Foreground Listener — logs arrival and adds to the in-app feed
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      const { title, body, data } = notification.request.content;
      console.log('Foreground Arrival:', title);
      addNotification({ title, body, data: data ?? {} });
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