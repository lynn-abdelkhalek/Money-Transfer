import React from 'react';
import { Pressable, Text } from 'react-native';
import theme from '../../theme';

export default function Chip({ label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical:8, paddingHorizontal:12,
        borderRadius: 999,
        backgroundColor: selected ? theme.colors.primary : '#fff',
        borderWidth:1, borderColor: theme.colors.border, marginRight: 8
      }}>
      <Text style={{ color: selected ? '#fff' : theme.colors.text, fontWeight:'600' }}>{label}</Text>
    </Pressable>
  );
}
