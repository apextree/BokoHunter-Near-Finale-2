import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function FeedScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <ScrollView contentContainerStyle={styles.scrollArea}>
        <Text style={styles.label}>Campus Stories</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bobcat Bash</Text>
          <Text style={styles.cardText}>📸 42 students posted from this location today.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Basketball Game Hunt</Text>
          <Text style={styles.cardText}>🏆 Bonus points for posting before halftime.</Text>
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