import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function SignUpScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cloud }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text>Sign Up Screen</Text>
      </ScrollView>
    </SafeAreaView>
  );
}