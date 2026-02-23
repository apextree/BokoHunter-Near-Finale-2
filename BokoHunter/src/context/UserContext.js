import React, { createContext, useState } from 'react';

// context for storing user-related global state such as points
const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentPoints, setCurrentPoints] = useState(0);
  const [allTimePoints, setAllTimePoints] = useState(0);

  const addPoints = (points) => {
    setCurrentPoints(prev => prev + points);
    setAllTimePoints(prev => prev + points);
  };

  const subtractPoints = (points) => {
    setCurrentPoints(prev => {
      const next = prev - points;
      if (next < 0) {
        console.warn('Cannot subtract points; would go negative');
        return prev;
      }
      return next;
    });
  };

  return (
    <UserContext.Provider
      value={{
        currentPoints,
        setCurrentPoints,
        allTimePoints,
        setAllTimePoints,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
