import React from 'react';
import {colors} from './src/theme/colors'

import { Entypo, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';


export default function SnapchatTopBar() {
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


const styles = StyleSheet.create({
  topBar: {
    backgroundColor: colors.maroon,
    paddingHorizontal: 14,
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topButton: { padding: 4 },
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
});