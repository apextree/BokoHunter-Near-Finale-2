import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';

const colors = {
  maroon: '#501214',
  gold: '#C9A227',
  white: '#FFFFFF',
  slate: '#302A2A',
};

export default function SelectedEventCard({ event }) {
  if (!event) return null;

  const points = event.points_reward || 50; 
  const attendees = event.attendeeCount || Math.floor(Math.random() * 20) + 1; // Mock number
  const imageUrl = event.image_url || 'https://images.unsplash.com/photo-1527891751199-702527060fce?auto=format&fit=crop&q=80&w=600';

  const formattedTime = new Date(event.startTime).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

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