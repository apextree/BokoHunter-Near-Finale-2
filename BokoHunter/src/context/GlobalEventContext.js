import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../../supabase';
import { createGlobalEvent } from '../models/GlobalEvent';

const GlobalEventContext = createContext(null);

export const GlobalEventProvider = ({ children }) => {
  const [globalEvents, setGlobalEvents] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const isEventActive = (start, end) => {
    const now = new Date();
    //return now >= new Date(start) && now <= new Date(end);
    if (start && end) return now >= new Date(start) && now <= new Date(end);
    if (start) return now >= new Date(start); // If only start time, active after start
    if (end) return now <= new Date(end); // If only end time, active before end
    return true; // If no time constraints, always active
  };
  
  //helpers
  const addGlobalEvent = async (newEvent) => {
    const { data, error } = await supabase
      .from('global_events')
      .insert([{
        id: newEvent.id,
        created_at: newEvent.createdAt,
        title: newEvent.title,
        description: newEvent.description,
        radius: newEvent.radius,
        is_active: newEvent.isActive,
        points_value: newEvent.pointsValue,
        event_coords: newEvent.eventCoords,
        event_type: newEvent.eventType,
        starts_at: newEvent.startsAt,
        ends_at: newEvent.endsAt,
      }
      ])
      .select('*');
    if (error) {
      console.warn('Failed to add global event to Supabase', error);
    }
    else {
      setGlobalEvents(prev => [...prev, ...data]);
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
      if (error) {
        console.warn('Failed to load global events from Supabase', error);
      }
      const globalEvents = data.map(event => createGlobalEvent(
        event.id,
        event.created_at,
        event.title,
        event.description,
        event.radius,
        isEventActive(event.starts_at, event.ends_at), // Determine active status based on current time and event's start/end times
        event.points_value,
        event.event_coords,
        event.event_type,
        event.starts_at,
        event.ends_at,
      ));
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