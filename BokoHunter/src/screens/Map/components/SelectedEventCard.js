import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const colors = {
  maroon: '#501214',
  gold: '#C9A227',
  white: '#FFFFFF',
  slate: '#302A2A',
};

export default function SelectedEventCard({ event }) {
  if (!event) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.meta}>Type: {event.type}</Text>
      <Text style={styles.meta}>Starts: {new Date(event.startTime).toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E7DFCC',
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  title: {
    color: colors.maroon,
    fontWeight: '700',
    fontSize: 16,
  },
  meta: {
    marginTop: 4,
    color: colors.slate,
    fontSize: 13,
    lineHeight: 18,
  },
});