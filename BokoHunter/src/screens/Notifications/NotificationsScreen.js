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
  const { notifications, clearAllNotifications } = useNotificationFeed();

  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <NotificationCard item={item} />}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.label}>Live Event Alerts</Text>
            {notifications.length > 0 && (
              <TouchableOpacity onPress={clearAllNotifications}>
                <Text style={styles.clearBtn}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>
        }
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.listArea}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  screenContainer:  { flex: 1, backgroundColor: colors.cloud },
  listArea:         { padding: 16, gap: 12, flexGrow: 1 },
  listHeader:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  label:            { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  clearBtn:         { color: colors.slate, fontSize: 13, fontWeight: '600' },
  card:             { backgroundColor: colors.white, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#E7DFCC' },
  cardHeader:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  cardTitle:        { color: colors.maroon, fontWeight: '700', fontSize: 16, flex: 1, marginRight: 8 },
  cardTime:         { color: colors.slate, fontSize: 12 },
  cardText:         { color: colors.slate, lineHeight: 20 },
  emptyContainer:   { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80 },
  emptyIcon:        { fontSize: 40, marginBottom: 12 },
  emptyText:        { color: colors.maroon, fontSize: 18, fontWeight: '700' },
  emptySubText:     { color: colors.slate, fontSize: 14, marginTop: 4 },
});