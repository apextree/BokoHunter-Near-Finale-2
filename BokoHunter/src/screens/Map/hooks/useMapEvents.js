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
<<<<<<< HEAD
        attendees: dbEvent.attendees || [],
=======
>>>>>>> 9bc3b4f (BA-129: Add hook to fetch data from Supabase and join location data)
      }));

      setEvents(formattedEvents);
    };

    // 1. Initial data fetch
    fetchEvents();

<<<<<<< HEAD
      const channel = supabase
      .channel('public:events')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'events' },
        (payload) => {
          // When a new event is inserted, re-fetch to grab the joined location data
          // so the pin drops on the map instantly without a reload.
          console.log('New event detected!', payload);
          fetchEvents(); 
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };

=======
>>>>>>> 9bc3b4f (BA-129: Add hook to fetch data from Supabase and join location data)
  }, []);

  return events;
}