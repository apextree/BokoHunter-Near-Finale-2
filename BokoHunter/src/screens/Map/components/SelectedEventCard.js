import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';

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
      
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        
        {/* Gradient overlay to ensure text/icons are always readable */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        />

        {/* Floating Category Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{event.type}</Text>
        </View>

        {/* Quick Action: Bookmark/Save Button */}
        <TouchableOpacity style={styles.bookmarkButton} activeOpacity={0.7}>
          <Ionicons name="bookmark-outline" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.contentContainer}>
        {/* Header Row  */}
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>{event.title}</Text>
        </View>

        {/* Stats Row */}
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
            <Text style={styles.statText}>Starts at {formattedTime}</Text>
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
    bottom: 30, 
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7DFCC',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    overflow: 'hidden', // Ensures the image respects the border radius
  },
  image: {
    width: '100%',
    height: 120, // Nice wide header image
    backgroundColor: '#E7DFCC',
  },
  contentContainer: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: colors.maroon,
    fontWeight: '800',
    fontSize: 20,
    flex: 1,
    paddingRight: 10,
  },
  badge: {
    backgroundColor: colors.cloud,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7DFCC',
  },
  badgeText: {
    color: colors.slate,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 16,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: colors.slate,
    fontSize: 13,
    fontWeight: '600',
  },
  ctaButton: {
    backgroundColor: colors.maroon,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  ctaIcon: {
    marginRight: 8,
  },
  ctaText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});