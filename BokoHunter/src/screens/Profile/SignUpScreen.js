import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { supabase, isValidTxStateEmail } from '../../../supabase';
import FloatingInput from './FloatingInput';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const next = {};

    if (!name.trim()) next.name = 'Name is required.';

    if (!email.trim()) {
      next.email = 'Email is required.';
    } else if (!isValidTxStateEmail(email.trim().toLowerCase())) {
      next.email = 'Must be a @txstate.edu or @students.txstate.edu email.';
    }

    if (!password) next.password = 'Password is required.';
    else if (password.length < 8) next.password = 'Must be at least 8 characters.';

    if (!confirmPassword) next.confirmPassword = 'Please confirm your password.';
    else if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSignUp = async () => {
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { full_name: name.trim() },
        },
      });

      if (error) {
        setServerError(error.message);
      } else {
        setSuccess(true);
      }
    } catch (e) {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

if (success) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cloud, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
      <View style={{
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: colors.maroon,
        justifyContent: 'center', alignItems: 'center',
        marginBottom: 16,
      }}>
        <Ionicons name="checkmark" size={40} color={colors.white} />
      </View>
      <Text style={{ fontSize: 26, fontWeight: '800', color: colors.maroon, marginBottom: 8 }}>
        You're all set!
      </Text>
      <Text style={{ fontSize: 15, color: colors.slate, opacity: 0.7, textAlign: 'center' }}>
        Welcome to BokoHunter, {name}!
      </Text>
    </SafeAreaView>
  );
}


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cloud }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>

        {/* Header */}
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
        {!!errors.name && (
          <Text style={{ color: 'red', fontSize: 12, marginBottom: 8, marginTop: -8 }}>
            {errors.name}
          </Text>
        )}

        <FloatingInput
          label="Texas State University Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        {!!errors.email && (
          <Text style={{ color: 'red', fontSize: 12, marginBottom: 8, marginTop: -8 }}>
            {errors.email}
          </Text>
        )}

        <FloatingInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {!!errors.password && (
          <Text style={{ color: 'red', fontSize: 12, marginBottom: 8, marginTop: -8 }}>
            {errors.password}
          </Text>
        )}

        <FloatingInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
        {!!errors.confirmPassword && (
          <Text style={{ color: 'red', fontSize: 12, marginBottom: 8, marginTop: -8 }}>
            {errors.confirmPassword}
          </Text>
        )}

        {/* Server error */}
        {!!serverError && (
          <Text style={{ color: 'red', fontSize: 13, marginBottom: 8, textAlign: 'center' }}>
            {serverError}
          </Text>
        )}

        {/* Submit button */}
        <TouchableOpacity
          onPress={handleSignUp}
          disabled={loading}
          style={{
            backgroundColor: colors.gold,
            paddingVertical: 14,
            borderRadius: 52,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 8,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? (
            <ActivityIndicator color={colors.maroon} size="small" />
          ) : (
            <Text style={{ color: colors.maroon, fontWeight: '800' }}>Create Account</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}