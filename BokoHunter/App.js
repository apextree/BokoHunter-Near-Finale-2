import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Entypo, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const colors = {
  maroon: '#501214',
  gold: '#C9A227',
  white: '#FFFFFF',
  cloud: '#F6F4F1',
  slate: '#302A2A',
};

function SnapchatTopBar() {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity style={styles.topButton}>
        <Ionicons name="person-circle-outline" size={28} color={colors.white} />
      </TouchableOpacity>
      <Text style={styles.topTitle}>BokoHunter</Text>
      <View style={styles.topActions}>
        <TouchableOpacity style={styles.topButton}>
          <Ionicons name="search" size={22} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.topButton}>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function MapScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar style="light" />
      <SnapchatTopBar />
      <View style={styles.mapPanel}>
        <Text style={styles.label}>Campus Map (default home)</Text>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={42} color={colors.maroon} />
          <Text style={styles.mapTitle}>Texas State Campus Activity Map</Text>
          <Text style={styles.mapSubtitle}>
            Pins show live events, quests, and check-in spots.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}


