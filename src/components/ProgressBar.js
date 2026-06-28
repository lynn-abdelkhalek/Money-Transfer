// src/components/ProgressBar.js
import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function ProgressBar({ value = 0 }) {
  const pct = Math.max(0, Math.min(1, value || 0));
  return (
    <View style={styles.wrap}>
      <View style={[styles.fill, { width: `${pct * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:{ height:8, backgroundColor:'#E5E7EB', borderRadius:999, overflow:'hidden' },
  fill:{ height:'100%', backgroundColor:'rgb(21, 137, 255)' },
});
