import React, { createContext, useState } from 'react';

// context for storing user-related global state such as points
const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentPoints, setCurrentPoints] = useState(0);
  const [allTimePoints, setAllTimePoints] = useState(0);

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
