import { createContext, useState, useEffect } from 'react';

const GlobalEventContext = createContext(null);

export const GlobalEventProvider = ({ children }) => {
  const [globalEvents, setGlobalEvents] = useState([]);

    //helpers
  const addGlobalEvent = (event) => setGlobalEvents(prev => [...prev, event]);
  const removeGlobalEvent = (id) => setGlobalEvents(prev => prev.filter(event => event.id !== id));
  const loadGlobalEvents = () => {
    //TODO: implement loading global events from storage
  };
  const saveGlobalEvents = () => {
    //TODO: implement saving global events to storage
  };
  
  
  return (
    <GlobalEventContext.Provider
      value={{
        globalEvents,
        setGlobalEvents,
        addGlobalEvent,
        removeGlobalEvent,
        loadGlobalEvents,
        saveGlobalEvents,
      }}
    >
      {children}
    </GlobalEventContext.Provider>
  );
};

export default GlobalEventContext;