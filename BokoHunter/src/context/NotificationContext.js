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

import React, { createContext, useContext, useState, useCallback } from 'react';

const MAX_NOTIFICATIONS = 20;

const NotificationContext = createContext();
