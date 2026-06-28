// src/components/Card.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import theme from '../theme';

export default function Card({ style, children }) {
  return <View style={[styles.card, style]}>{children}</View>;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius,
    borderWidth: 1, borderColor: theme.colors.border,
    padding: 16, shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 8, shadowOffset: { width:0, height:3 }, elevation: 2,
  },
});
