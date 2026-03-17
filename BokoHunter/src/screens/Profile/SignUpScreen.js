import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function SignUpScreen() {
  return (
<View style={{ alignItems: 'center', paddingVertical: 32, gap: 8 }}>
  <View style={{
    width: 68, height: 68, borderRadius: 34,
    backgroundColor: colors.maroon,
    justifyContent: 'center', alignItems: 'center',
  }}>
    <Ionicons name="paw" size={32} color={colors.white} />
  </View>
  <Text style={{ fontSize: 28, fontWeight: '800', color: colors.maroon }}>
    BokoHunter
  </Text>
  <Text style={{ fontSize: 15, color: colors.slate, opacity: 0.6 }}>
    Create your account
  </Text>
</View>
  );
}