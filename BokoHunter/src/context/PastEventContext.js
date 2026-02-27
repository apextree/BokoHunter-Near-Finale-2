import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@past_events';

const PastEventContext = createContext(null);

export const PastEventProvider = ({ children }) => {
  const [pastEvents, setPastEvents] = useState([]);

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