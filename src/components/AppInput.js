// src/components/AppInput.js
import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function AppInput(props) {
  return <TextInput style={[styles.input, props.style]} {...props} />;
}

const styles = StyleSheet.create({
  input:{ height:52, borderRadius:12, borderWidth:1, 
    borderColor:'#111', paddingHorizontal:14, backgroundColor:'#fff', fontSize:16 }
});
