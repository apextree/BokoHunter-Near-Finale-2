import React, { useContext } from 'react';
import { Button, View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SnapchatTopBar from '../../components/SnapchatTopBar';
import { colors } from '../../theme/colors';
import UserContext from '../../context/UserContext';
import SignUpScreen from './SignUpScreen';
import { supabase } from '../../../supabase';


import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { session, currentPoints, allTimePoints, sessionLoading } = useContext(UserContext);

if (sessionLoading) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cloud, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={colors.maroon} />
    </SafeAreaView>
  );
}

  if (!session) {
    return <SignUpScreen />;
  }

  const handleLogout = async () => {
      await supabase.auth.signOut();
  };

    return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView contentContainerStyle={styles.scrollArea}>

        {/* Header */}
        <Text style={styles.label}>My Profile</Text>

        {/* Account info card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account</Text>
          <Text style={styles.cardText}>
            Name: {session.user.user_metadata.full_name}
          </Text>
          <Text style={styles.cardText}>
            Email: {session.user.email}
          </Text>
        </View>

        {/* Points card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Points</Text>
          <Text style={styles.cardText}>Current Points: {currentPoints}</Text>
          <Text style={styles.cardText}>All Time Points: {allTimePoints}</Text>
        </View>

        {/* Logout button */}
        <TouchableOpacity
          onPress={handleLogout}
          style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color={colors.white} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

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
    logoutButton: {
    flexDirection: 'row',
    backgroundColor: colors.maroon,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  logoutText: { color: colors.white, fontWeight: '700', fontSize: 16 },
});