import { createContext, useState, useEffect } from 'react';

const GlobalEventContext = createContext(null);

export const GlobalEventProvider = ({ children }) => {
  const [globalEvents, setGlobalEvents] = useState([]);

    //helpers
  const addEvent = (event) => setGlobalEvents(prev => [...prev, event]);
  const removeEvent = (id) => setGlobalEvents(prev => prev.filter(event => event.id !== id));
  const loadEvents = () => {
    //TODO: implement loading global events from storage
  };
  const saveEvents = () => {
    //TODO: implement saving global events to storage
  };
  
  return (
    <GlobalEventContext.Provider
      value={{
        globalEvents,
        setGlobalEvents,
        addEvent,
        removeEvent,
        loadEvents,
        saveEvents,
      }}
    >
      {children}
    </GlobalEventContext.Provider>
  );
};

export default GlobalEventContext;