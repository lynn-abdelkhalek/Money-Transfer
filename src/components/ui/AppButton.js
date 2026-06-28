// src/components/AppButton.js
import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import theme from '../theme';

export default function AppButton({ title, onPress, variant='primary', style }) {
  const bg = variant==='primary' ? theme.colors.primary :
            variant==='outline' ? 'transparent' : theme.colors.card;
  const border = variant==='outline' ? theme.colors.primary : 'transparent';
  const color = variant==='outline' ? theme.colors.primary : '#fff';

  return (
    <Pressable onPress={onPress} style={({pressed})=>[
      styles.btn, { backgroundColor: bg, borderColor: border, opacity: pressed?0.85:1 }, style
    ]}>
      <Text style={[styles.txt, { color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  txt: { fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
});
