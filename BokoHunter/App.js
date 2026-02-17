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
