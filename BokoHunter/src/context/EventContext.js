import React, { createContext, useState } from 'react';

const EventContext = createContext(null);

export const EventProvider = ({ children }) => {
  const [pastEvents, setPastEvents] = useState([]);

  //helpers
  const addEvent = (event) => setPastEvents(prev => [...prev, event]);
  const removeEvent = (id) => setPastEvents(prev => prev.filter(event => event.id !== id));
  
  return (
    <EventContext.Provider
      value={{
        pastEvents,
        setPastEvents,
        addEvent,
        removeEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export default EventContext;