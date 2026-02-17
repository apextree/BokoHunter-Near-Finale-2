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

function RewardsScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <ScrollView contentContainerStyle={styles.scrollArea}>
        <Text style={styles.label}>Rewards & Badges</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Current Streak: 5 days</Text>
          <Text style={styles.cardText}>Keep checking into campus events to unlock gold perks.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Next Badge: Bobcat Explorer</Text>
          <Text style={styles.cardText}>Visit 3 new campus locations this week.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NotificationsScreen() {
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

function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <SnapchatTopBar />
      <View style={styles.scrollArea}>
        <Text style={styles.label}>My Profile</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>@bobcat_hunter</Text>
          <Text style={styles.cardText}>Level 9 • 1,350 XP • 15 badges earned</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Map"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.white,
          tabBarStyle: {
            backgroundColor: colors.maroon,
            height: 74,
            borderTopWidth: 0,
          },
          tabBarIcon: ({ color, focused }) => {
            if (route.name === 'Feed') {
              return <Ionicons name={focused ? 'people' : 'people-outline'} size={24} color={color} />;
            }
            if (route.name === 'Rewards') {
              return <MaterialCommunityIcons name={focused ? 'trophy' : 'trophy-outline'} size={24} color={color} />;
            }
            if (route.name === 'Map') {
              return (
                <View style={[styles.centerMapIcon, focused && styles.centerMapIconActive]}>
                  <Entypo name="location-pin" size={30} color={focused ? colors.maroon : colors.white} />
                </View>
              );
            }
            if (route.name === 'Alerts') {
              return <Ionicons name={focused ? 'notifications' : 'notifications-outline'} size={24} color={color} />;
            }
            return <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Feed" component={FeedScreen} />
        <Tab.Screen name="Rewards" component={RewardsScreen} />
        <Tab.Screen name="Map" component={MapScreen} />
        <Tab.Screen name="Alerts" component={NotificationsScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: colors.cloud,
  },
  topBar: {
    backgroundColor: colors.maroon,
    paddingHorizontal: 14,
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topButton: {
    padding: 4,
  },
  topActions: {
    flexDirection: 'row',
    gap: 10,
  },
  topTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  mapPanel: {
    flex: 1,
    padding: 16,
  },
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
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  mapTitle: {
    marginTop: 8,
    color: colors.maroon,
    fontWeight: '700',
    fontSize: 20,
    textAlign: 'center',
  },
  mapSubtitle: {
    marginTop: 8,
    color: colors.slate,
    textAlign: 'center',
    lineHeight: 20,
  },
  label: {
    color: colors.maroon,
    fontSize: 22,
    fontWeight: '800',
  },
  scrollArea: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E7DFCC',
  },
  cardTitle: {
    color: colors.maroon,
    fontWeight: '700',
    fontSize: 16,
  },
  cardText: {
    marginTop: 6,
    color: colors.slate,
    lineHeight: 20,
  },
  centerMapIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginTop: -16,
    backgroundColor: '#6D1A1C',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.white,
    borderWidth: 2,
  },
  centerMapIconActive: {
    backgroundColor: colors.gold,
  },
});