import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { colors } from '../../theme/colors';

export default function FloatingInput({
  label,
  value,
  onChangeText,
  autoCapitalize = 'none',
  keyboardType = 'default',
  secureTextEntry = false,
}) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ fontSize: 13, fontWeight: '600', color: colors.slate, marginBottom: 6 }}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        style={{
          height: 50,
          borderWidth: 1.5,
          borderColor: '#D6CFC4',
          borderRadius: 12,
          paddingHorizontal: 14,
          fontSize: 15,
          color: colors.slate,
          backgroundColor: colors.white,
        }}
      />
    </View>
  );
}