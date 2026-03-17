import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import FloatingInput from './FloatingInput';
import { isValidTxStateEmail } from '../../../supabase';

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

const validate = () => {
  if (!email.trim()) {
    console.log('error: email is empty');
    return false;
  }
  if (!isValidTxStateEmail(email.trim().toLowerCase())) {
    console.log('error: invalid email domain');
    return false;
  }
  console.log('email valid!');
  return true;
};

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cloud }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>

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

        {/* Fields */}
        <FloatingInput
          label="Full Name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
        <FloatingInput
          label="Texas State University Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <FloatingInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <FloatingInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <TouchableOpacity
            onPress={validate}
            style={{
            backgroundColor: colors.gold,
            paddingVertical: 14,
            borderRadius: 52,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 8,
        }}
>
  <Text style={{ color: colors.maroon, fontWeight: '800' }}>
    Create Account
  </Text>
</TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
}