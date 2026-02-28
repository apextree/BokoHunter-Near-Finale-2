import React from 'react';
import { SafeAreaView, ScrollView, Text, View, StyleSheet } from 'react-native';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';

export default function StaticScreen({ title, cards = [] }) {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <ScrollView contentContainerStyle={styles.scrollArea}>
        <Text style={styles.label}>{title}</Text>
        {cards.map((card) => (
          <View key={card.title} style={styles.card}>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardText}>{card.body}</Text>
          </View>
        ))}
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