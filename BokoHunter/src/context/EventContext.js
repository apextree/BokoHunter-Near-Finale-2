import React, { createContext, useState } from 'react';

const EventContext = createContext(null);

export const EventProvider = ({ children }) => {
  const [pastEvents, setPastEvents] = useState([]);

  return (
    <EventContext.Provider
      value={{
        pastEvents,
        setPastEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export default EventContext;