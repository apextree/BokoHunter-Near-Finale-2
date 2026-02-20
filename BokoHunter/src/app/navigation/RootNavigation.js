import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Entypo, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import FeedScreen from '../../screens/Feed/FeedScreen';
import RewardsScreen from '../../screens/Rewards/RewardsScreen';
import MapScreen from '../../screens/Map/MapScreen';
import CameraScreen from '../../screens/Camera/CameraScreen';
import NotificationsScreen from '../../screens/Notifications/NotificationsScreen';
import ProfileScreen from '../../screens/Profile/ProfileScreen';
import { colors } from '../../theme/colors';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Map"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.white,
        tabBarStyle: { backgroundColor: colors.maroon, height: 74, borderTopWidth: 0 },
        tabBarIcon: ({ color, focused }) => {
          if (route.name === 'Feed') return <Ionicons name={focused ? 'people' : 'people-outline'} size={24} color={color} />;
          if (route.name === 'Rewards') return <MaterialCommunityIcons name={focused ? 'trophy' : 'trophy-outline'} size={24} color={color} />;
          if (route.name === 'Camera') return (
            <View style={[styles.centerCameraIcon, focused && styles.centerCameraIconActive]}>
              <Ionicons name="camera" size={28} color={focused ? colors.maroon : colors.white} />
            </View>
          );
          if (route.name === 'Map') return <Entypo name="location-pin" size={24} color={color} />;
          if (route.name === 'Alerts') return <Ionicons name={focused ? 'notifications' : 'notifications-outline'} size={24} color={color} />;
          return <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />;
        },
      })}
   >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Rewards" component={RewardsScreen} />
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Alerts" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  centerCameraIcon: {
    width: 56, height: 56, borderRadius: 28, marginTop: -16,
    backgroundColor: '#6D1A1C', justifyContent: 'center', alignItems: 'center',
    borderColor: colors.white, borderWidth: 2,
  },
  centerCameraIconActive: { backgroundColor: colors.gold },
});