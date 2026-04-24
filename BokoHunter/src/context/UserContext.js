import React, { createContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../../supabase';
const STORAGE_KEY = '@user_data';

// context for storing user-related global state such as points
const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentPoints, setCurrentPoints] = useState(0);
  const [allTimePoints, setAllTimePoints] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [session, setSession] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);


  const addPoints = async (amount) => {
    if (!isLoaded)
      return;

    if (amount < 0) {
      console.warn('Cannot add a negative value. Try subtractPoints function instead.');
      return;
    }

    setCurrentPoints(prev => {
      if (prev + amount < 0) {
        console.warn('Cannot update points; would go negative');
        return prev;
      }
      return prev + amount;
    });
    setAllTimePoints(prev => prev + amount);

    saveUserData();
  };

  const subtractPoints = async (amount) => {
    if (!isLoaded)
      return;

    if (amount < 0) {
      console.warn('Cannot subtract a negative value. Try addPoints function instead.');
      return;
    }

    setCurrentPoints(prev => {
      if (prev - amount < 0) {
        console.warn('Cannot update points; would go negative');
        return prev;
      }
      return prev - amount;
    });

    saveUserData();
  };

  const resetAllPoints = async () => {
    if (!isLoaded)
      return;
    setCurrentPoints(0);
    setAllTimePoints(0);
    saveUserData();
  };

  const loadUserData = async () => {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) {
        const data = JSON.parse(json);
        setCurrentPoints(data.currentPoints || 0);
        setAllTimePoints(data.allTimePoints || 0);
        console.log('Successfully loaded user data');
        setIsLoaded(true);
      }
    } catch (e) {
      console.warn('Failed to load user data', e);
    }
  };

  const saveUserData = async () => {
    if (!isLoaded)
      return;
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentPoints,
        allTimePoints
      }));
      console.log('Saved data:', { currentPoints, allTimePoints });
    } catch (e) {
      console.warn('Failed to save user data', e);
    }
  };

  // Load user data on mount
  React.useEffect(() => {
    loadUserData();
  }, []);

  // Save user data whenever points change
  React.useEffect(() => {
    saveUserData();
  }, [currentPoints, allTimePoints, isLoaded]);

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: {subscription} } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setSessionLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);
  return (
    <UserContext.Provider
      value={{
        currentPoints,
        setCurrentPoints,
        allTimePoints,
        setAllTimePoints,
        addPoints,
        subtractPoints,
        resetAllPoints,
        loadUserData,
        saveUserData,
        session,
        setSession,
        sessionLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
