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
    <View style={styles.container}>
      {markerLegendItems.map((type) => (
        <View key={type} style={styles.item}>
          <View
            style={[
              styles.dot,
              { backgroundColor: getMarkerColorByType(type) },
            ]}
          />
          <Text style={styles.label}>{capitalize(type)}</Text>
        </View>
      ))}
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