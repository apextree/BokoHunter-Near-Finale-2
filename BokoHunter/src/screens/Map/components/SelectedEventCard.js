import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';

export default function SelectedEventCard({ event, onCheckIn }) {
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
      {/* Event Image */}
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      
      <View style={styles.contentContainer}>
        {/* Title and Type Badge */}
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>{event.title}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{event.type}</Text>
          </View>
        </View>

        {/* Stats Row (Points, People, Time) */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="star" size={16} color={colors.gold} />
            <Text style={styles.statText}>{points} pts</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="people" size={16} color={colors.maroon} />
            <Text style={styles.statText}>{attendees} here</Text>
          </View>

          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={16} color={colors.slate} />
            <Text style={styles.statText}>{formattedTime}</Text>
          </View>
        </View>

        {/* Call to Action Button */}
        <TouchableOpacity 
          style={styles.ctaButton} 
          activeOpacity={0.8}
          onPress={() => onCheckIn && onCheckIn(event)}
        >
          <Ionicons name="camera" size={20} color={colors.white} style={styles.ctaIcon} />
          <Text style={styles.ctaText}>Check In to Event</Text>
        </TouchableOpacity>
      </View>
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