import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@past_events';

const PastEventContext = createContext(null);

export const PastEventProvider = ({ children }) => {
  const [pastEvents, setPastEvents] = useState([]);

    //helpers
  const addEvent = (event) => setPastEvents(prev => [...prev, event]);
  const removeEvent = (id) => setPastEvents(prev => prev.filter(event => event.id !== id));
  const loadEvents = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          setPastEvents(JSON.parse(json));
          console.log('Successfully loaded past events');
        }
      } catch (e) {
        console.warn('Failed to load past events', e);
      }
    };
  const saveEvents = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(pastEvents));
        console.log('Successfully saved events');
      } catch (e) {
        console.warn('Failed to save events to storage', e);
      }
    };
  const clearAllEvents = async () => {
      try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setPastEvents([]);
      } catch (e) {
        console.warn('Failed to clear past events from storage', e);
      }
  };
  
  // load stored events on mount
  useEffect(() => {
    loadEvents();
  }, []);

  // write events back to storage whenever they change
  useEffect(() => {
    saveEvents();
  }, [pastEvents]);
  
  return (
    <PastEventContext.Provider
      value={{
        pastEvents,
        setPastEvents,
        addEvent,
        removeEvent,
        clearAllEvents,
      }}
    >
      {children}
    </PastEventContext.Provider>
  );
};

export default PastEventContext;