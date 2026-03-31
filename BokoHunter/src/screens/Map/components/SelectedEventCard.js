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
            <Ionicons name="people" size={16} color={status.isEnded ? colors.slate : colors.maroon} />
            <Text style={[styles.statText, status.isEnded && styles.textDisabled]}>
              {attendeeCount} attended
            </Text>
          </View>

          <View style={styles.statItem}>
            <Ionicons 
              name="time-outline" 
              size={16} 
              color={status.isEnded ? colors.slate : (status.isStarted ? colors.gold : colors.slate)} 
            />
            <Text style={[
              styles.statText, 
              status.isStarted && !status.isEnded && { color: colors.gold, fontWeight: '700' },
              status.isEnded && styles.textDisabled
            ]}>
              {status.label}
            </Text>
          </View>
        </View>

        {/* Disable Check-In button if event has ended */}
        <TouchableOpacity 
          style={[styles.ctaButton, status.isEnded && styles.ctaDisabled]} 
          disabled={status.isEnded}
          onPress={() => onCheckIn && onCheckIn(event)}
        >
          <Text style={styles.ctaText}>
            {status.isEnded ? "Event Finished" : "Check In"}
          </Text>
        </TouchableOpacity>
      </View>

          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={16} color={colors.slate} />
            <Text style={styles.statText}>Starts at {formattedTime}</Text>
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
    overflow: 'hidden',
  },

  imageContainer: {
    width: '100%',
    height: 140, 
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E7DFCC',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%', 
  },
  badge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: colors.maroon, 
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase', 
  },
  bookmarkButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)', 
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },

  contentContainer: {
    padding: 16,
    paddingTop: 12, 
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    color: colors.maroon,
    fontWeight: '800',
    fontSize: 22, 
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', 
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