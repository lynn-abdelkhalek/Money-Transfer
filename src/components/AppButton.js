// src/components/AppButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AppButton({ title, onPress, style, small, variant='primary', disabled }) {
  const base = [styles.btn, small && styles.small, variant === 'ghost' && styles.ghost, style];
  return (
    <TouchableOpacity onPress={onPress} style={base} disabled={disabled}>
      <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn:{ height:52, borderRadius:12, backgroundColor:'rgb(21, 137, 255)', 
    alignItems:'center', justifyContent:'center', paddingHorizontal:16 },
  small:{ height:44 },
  text:{ color:'#fff', fontWeight:'600', fontSize:16 },
  ghost:{ backgroundColor:'#EEF2FF' },
  ghostText:{ color:'rgb(21, 137, 255)' },
});
