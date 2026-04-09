import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../../supabase';

const GlobalEventContext = createContext(null);

export const GlobalEventProvider = ({ children }) => {
  const [globalEvents, setGlobalEvents] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

    //helpers
  const addGlobalEvent = async (newEvent) => {
    const { data, error } = await supabase
      .from('global_events')
      .insert([{
        id: newEvent.id,
        created_at: newEvent.createdAt,
        title: newEvent.title,
        description: newEvent.description,
        latitude: newEvent.latitude,
        longitude: newEvent.longitude,
        radius: newEvent.radius,
        is_active: newEvent.isActive,
        points_value: newEvent.pointsValue,
      }
      ])
      .select('*');
    if (error) {
      console.warn('Failed to add global event to Supabase', error);
    }
    else {
      setGlobalEvents(prev => [...prev, data]);
      console.log('Successfully added global event to Supabase', data);
    }
  };
  
  const removeGlobalEvent = (id) => setGlobalEvents(prev => prev.filter(event => event.id !== id));
  const loadGlobalEvents = async () => {
    setIsLoaded(false);
    try {
      const { data, error } = await supabase
        .from('global_events')
        .select('*')
        .eq('is_active', true);
      if (error) {
        console.warn('Failed to load global events from Supabase', error);
      }
      const globalEvents = data.map(event => ({
        id: event.id,
        createdAt: event.created_at,
        title: event.title,
        description: event.description,
        latitude: event.latitude,
        longitude: event.longitude,
        radius: event.radius,
        isActive: event.is_active,
        pointsValue: event.points_value,
      }));
      setGlobalEvents(globalEvents);
      console.log('Successfully loaded global events from Supabase', globalEvents);
    }
    catch (error) {
      console.warn('Error fetching global events from Supabase', error);
    }
    finally {
      setIsLoaded(true);
    }
  };
  const saveGlobalEvents = () => {
    //TODO: implement saving global events to storage
  };
  const clearGlobalEvents = () => {
    //TODO: implement clearing global events from storage
  };

  
  useEffect(() => {
    loadGlobalEvents();
  }, []);
  
  return (
    <GlobalEventContext.Provider
      value={{
        globalEvents,
        setGlobalEvents,
        addGlobalEvent,
        removeGlobalEvent,
        loadGlobalEvents,
        saveGlobalEvents,
        clearGlobalEvents,
        isLoaded,
      }}
    >
      {children}
    </GlobalEventContext.Provider>
  );
};

export default GlobalEventContext;