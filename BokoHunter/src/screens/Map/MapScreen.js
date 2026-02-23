import React, { useMemo, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';
import { useMapEvents } from './hooks/useMapEvents';
import SelectedEventCard from './components/SelectedEventCard';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  const events = useMapEvents();
  const [selectedEventId, setSelectedEventId] = useState(null);

  const selectedEvent = useMemo(
    () => events.find((event) => event.id === selectedEventId) ?? null,
    [events, selectedEventId]
  );
  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar style="light" />
      <SnapchatTopBar />
      <View style={styles.mapPanel}>
        <Text style={styles.label}>Campus Map (default home)</Text>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={42} color={colors.maroon} />
          <Text style={styles.mapTitle}>Texas State Campus Activity Map</Text>
          <Text style={styles.mapSubtitle}>Pins show live events, quests, and check-in spots.</Text>
        </View>

        <Text style={styles.label}>Campus Map (default home)</Text>

        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 29.8883,
            longitude: -97.9384,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onPress={() => setSelectedEventId(null)}
        >
          {events.map((event) => (
            <Marker
              key={event.id}
              coordinate={{ latitude: event.lat, longitude: event.lng }}
              title={event.title}
              description={event.type}
              pinColor={event.id === selectedEventId ? colors.gold : colors.maroon}
              onPress={() => setSelectedEventId(event.id)}
            />
          ))}
        </MapView>

        <SelectedEventCard event={selectedEvent} />


      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  mapPanel: { 
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 0, 
  },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800', marginBottom: 10, },
  map: {
    flex: 1,
    borderRadius: 16,
  },
});