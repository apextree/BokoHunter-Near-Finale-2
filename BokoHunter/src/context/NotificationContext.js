/**
 * NotificationContext.js
 *
 * Stores the in-app notification feed. When a push notification arrives while
 * the app is open, it is prepended to the list here so it appears on the
 * Alerts screen in real time. The list is capped at 20 items — oldest entries
 * are automatically discarded when the limit is reached.
 *
 * BA-125 will add AsyncStorage persistence to this context so the feed
 * survives app restarts.
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@notification_feed';
const MAX_NOTIFICATIONS = 20;

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // ── Persistence helpers ──────────────────────────────────────────────────

  const loadNotifications = async () => {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) {
        setNotifications(JSON.parse(json));
        console.log('[NotificationContext] Feed loaded from storage.');
      }
    } catch (e) {
      console.warn('[NotificationContext] Failed to load feed:', e);
    } finally {
      setIsLoaded(true);
    }
  };

  const saveNotifications = async (items) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('[NotificationContext] Failed to save feed:', e);
    }
  };

  const clearAllNotifications = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setNotifications([]);
    } catch (e) {
      console.warn('[NotificationContext] Failed to clear feed:', e);
    }
  };


  const addNotification = useCallback(({ title, body, data = {} }) => {
    const newItem = {
      id: Date.now().toString(),
      title,
      body,
      data,
      receivedAt: new Date().toISOString(),
    };

    setNotifications(prev => [newItem, ...prev].slice(0, MAX_NOTIFICATIONS));
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationFeed() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotificationFeed must be used within a NotificationProvider');
  }
  return ctx;
}
