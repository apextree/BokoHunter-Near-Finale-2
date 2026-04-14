import { useEffect, useState } from 'react';

import { supabase } from '../../../../supabase'; 

export function useMapEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      // Fetch events with the PostGIS geography column instead of joining a separate locations table
      const { data, error } = await supabase
        .from('global_events')
        .select('*, event_coords::json');

      if (error) {
        console.error('Error fetching Supabase events:', error);
        return;
      }

      // Map the relational database schema into the flat structure the Map UI expects
      const formattedEvents = (data || []).map((dbEvent) => {

        const coords = dbEvent.event_coords?.coordinates;

        const mockAttendeeCount = Math.floor(Math.random() * 75) + 5; 
    
    
        const demoAttendeesList = new Array(mockAttendeeCount).fill('demo-user-id');
        const attendeesList = dbEvent.attendees || [];
        // Calculate a weight for the heatmap based on attendee count (e.g., max 50 people = weight 1.0)
        const calculatedWeight = Math.min(demoAttendeesList.length / 50, 1.0) || 0.1; // Default to 0.1 so it still shows up

        return {
          id: dbEvent.id,
          title: dbEvent.title,
          lat: coords ? coords[1] : 0,
          lng: coords ? coords[0] : 0,
          type: dbEvent.type || 'social',
          startTime: dbEvent.starts_at,
          attendees: demoAttendeesList,
          weight: calculatedWeight, // Add weight for the heatmap
        };
    });

      setEvents(formattedEvents);
    };

    //  Initial data fetch
    fetchEvents();

      const channel = supabase
      .channel('public:events')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'global_events' },
        (payload) => {
          // When a new event is inserted, re-fetch so the pin drops on the map instantly.
          console.log('New event detected!', payload);
          fetchEvents(); 
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };

  }, []);

  return events;
}