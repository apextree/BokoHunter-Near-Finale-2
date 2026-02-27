import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@past_events';

const PastEventContext = createContext(null);

export const PastEventProvider = ({ children }) => {
  const [pastEvents, setPastEvents] = useState([]);

  // load stored events on mount
  useEffect(() => {
    const load = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          setPastEvents(JSON.parse(json));
        }
      } catch (e) {
        console.warn('Failed to load past events', e);
      }
    };

    load();
  }, []);

  // write events back to storage whenever they change
  useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(pastEvents));
      } catch (e) {
        console.warn('Failed to save event(s) to storage', e);
      }
    };

    save();
  }, [pastEvents]);

  //helpers
  const addEvent = (event) => setPastEvents(prev => [...prev, event]);
  const removeEvent = (id) => setPastEvents(prev => prev.filter(event => event.id !== id));
  
  return (
    <PastEventContext.Provider
      value={{
        pastEvents,
        setPastEvents,
        addEvent,
        removeEvent,
      }}
    >
      {children}
    </PastEventContext.Provider>
  );
};

export default PastEventContext;