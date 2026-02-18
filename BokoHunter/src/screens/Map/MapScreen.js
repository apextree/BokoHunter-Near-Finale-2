import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar style="light" />
      <SnapchatTopBar />
      <View style={styles.mapPanel}>
        <Text style={styles.label}>Campus Map (default home)</Text>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={42} color={colors.maroon} />
          <Text style={styles.mapTitle}>Texas State Campus Activity Map</Text>
          <Text style={styles.mapSubtitle}>Pins show live events, quests, and check-in spots.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: colors.cloud },
  mapPanel: { flex: 1, padding: 16 },
  label: { color: colors.maroon, fontSize: 22, fontWeight: '800' },
  mapPlaceholder: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    marginTop: 12,
    minHeight: 260,
  },
    mapTitle: {
    marginTop: 8,
    color: colors.maroon,
    fontWeight: '700',
    fontSize: 20,
    textAlign: 'center',
  },
  mapSubtitle: { marginTop: 8, color: colors.slate, textAlign: 'center', lineHeight: 20 },
});