import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getMarkerColorByType, markerLegendItems } from '../utils/mapEventColors';

const colors = {
  white: '#FFFFFF',
  slate: '#302A2A',
  border: '#E7DFCC',
};

export default function MapLegend() {
  return (
    <View style={styles.mapContainer}>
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
        pinColor={
          event.id === selectedEventId
            ? colors.gold
            : getMarkerColorByType(event.type)
        }
        onPress={() => setSelectedEventId(event.id)}
      />
    ))}
  </MapView>

  <MapLegend />
</View>
  );
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 8,
    right: 12,
    zIndex: 10,      // helps on Android
    elevation: 10,   // helps on Android
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  label: {
    color: colors.slate,
    fontSize: 12,
    fontWeight: '600',
  },
 mapContainer: {
  flex: 1,
  position: 'relative',
},
map: {
  ...StyleSheet.absoluteFillObject,
  borderRadius: 16,
},


});