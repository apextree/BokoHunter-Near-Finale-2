import React, { useContext } from 'react';
import { Button, View, Text, StyleSheet, ScrollView } from 'react-native';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';
import UserContext from '../../context/UserContext';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { currentPoints, allTimePoints, addPoints, subtractPoints, resetAllPoints } = useContext(UserContext);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <View style={styles.scrollArea}>
        <Text style={styles.label}>My Profile</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>@bobcat_hunter</Text>
          <Text style={styles.cardText}>Level 9 • {currentPoints} Points Currently • {allTimePoints} Points All-Time • 15 badges earned</Text>
        </View>
        <Button title="Add 10 pts" onPress={() => addPoints(10)} />
        <Button title="Subtract 10 pts" onPress={() => subtractPoints(10)} />
        <Button title="Reset Points" onPress={() => resetAllPoints()} />
      </View>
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