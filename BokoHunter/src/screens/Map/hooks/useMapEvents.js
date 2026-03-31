import { useEffect, useState } from 'react';

import { supabase } from '../../../../supabase'; 

export function useMapEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      // Fetch events and join the associated location data
      const { data, error } = await supabase
        .from('events')
        .select('*, locations(*)');

      if (error) {
        console.error('Error fetching Supabase events:', error);
        return;
      }

      // Map the relational database schema into the flat structure the Map UI expects
      const formattedEvents = (data || []).map((dbEvent) => ({
        id: dbEvent.id,
        title: dbEvent.title,
        // Extract lat/lng from the joined locations table
        lat: dbEvent.locations?.latitude || 29.8883, 
        lng: dbEvent.locations?.longitude || -97.9384,
        // Fallback to 'social' if your DB doesn't have a type column yet
        type: dbEvent.type || 'social', 
        startTime: dbEvent.starts_at,
      }));

      setEvents(formattedEvents);
    };

    // 1. Initial data fetch
    fetchEvents();

  }, []);

  return events;
}