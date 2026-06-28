// src/components/AppInput.js
import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import theme from '../theme';

export default function AppInput({ label, style, inputStyle, ...props }) {
  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        {...props}
        placeholderTextColor={theme.colors.muted}
        style={[styles.input, inputStyle]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,  
  },
  label: {
    marginBottom: 8,
    color: theme.colors.muted,
    fontWeight: '600',
  },
  input: {
    height: 52,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd',       // Now works
    fontSize: 16,
    color: theme.colors.text,
  },
});
