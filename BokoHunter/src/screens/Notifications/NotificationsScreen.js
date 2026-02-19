import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';

import { SafeAreaView } from 'react-native-safe-area-context';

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