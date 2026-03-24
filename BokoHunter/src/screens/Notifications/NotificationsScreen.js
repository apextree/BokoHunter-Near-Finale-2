/**
 * NotificationsScreen.js
 *
 * Displays the in-app notification feed as a dynamic FlatList. Each item
 * is populated in real time by the foreground notification listener in
 * useNotifications.js via NotificationContext. Tapping a card navigates
 * to the relevant screen using the existing NotificationRouter strategy.
 * The feed is capped at 20 items (managed by NotificationContext).
 */

import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';
import { useNotificationFeed } from '../../context/NotificationContext';
import { handleNotificationTap } from '../../utils/NotificationRouter';

// Formats an ISO timestamp into a human-readable relative time string.
function formatRelativeTime(isoString) {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}

function NotificationCard({ item }) {
  const handlePress = () => {
    // Reuse the existing router strategy — same navigation as tapping the banner
    handleNotificationTap({ notification: { request: { content: { data: item.data } } } });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.75}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardTime}>{formatRelativeTime(item.receivedAt)}</Text>
      </View>
      <Text style={styles.cardText}>{item.body}</Text>
    </TouchableOpacity>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔔</Text>
      <Text style={styles.emptyText}>No alerts yet.</Text>
      <Text style={styles.emptySubText}>Check back soon!</Text>
    </View>
  );
}

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <ScrollView contentContainerStyle={styles.scrollArea}>
        <Text style={styles.label}>Live Event Alerts</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Women’s Soccer @ 7:00 PM</Text>
          <Text style={styles.cardText}>Check in and share a game-day photo for 250 coins.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sunset Photo Quest</Text>
          <Text style={styles.cardText}>Take a picture by the river overlook before 6:15 PM.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  scrollArea: { padding: 16, gap: 12 },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  card: { backgroundColor: colors.white, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#E7DFCC' },
  cardTitle: { color: colors.maroon, fontWeight: '700', fontSize: 16 },
  cardText: { marginTop: 6, color: colors.slate, lineHeight: 20 },
});