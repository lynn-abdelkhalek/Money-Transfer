// src/components/AmountSheet.js
import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Pressable } from 'react-native';
import theme from '../theme';

export default function AmountSheet({ visible, onClose, onConfirm, title='Amount (USD)' }) {
  const [val, setVal] = useState('');
  const confirm = () => {
    const n = Number(val);
    if (!n || n <= 0) return;
    onConfirm(n); setVal(''); onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={{ flex:1, backgroundColor:'rgba(0,0,0,0.3)' }} onPress={onClose} />
      <View style={{ backgroundColor:'#fff', padding:16, borderTopLeftRadius:16, borderTopRightRadius:16, position:'absolute', bottom:0, left:0, right:0 }}>
        <Text style={{ fontSize:16, fontWeight:'800', color: theme.colors.text, marginBottom:10 }}>{title}</Text>
        <TextInput keyboardType="numeric" placeholder="0.00" value={val} onChangeText={setVal}
          style={{ borderWidth:1, borderColor:'#E5E7EB', borderRadius:12, padding:12, fontSize:18, color:theme.colors.text, marginBottom:12 }} />
        <Pressable onPress={confirm} style={({pressed})=>[{ backgroundColor: theme.colors.primary, borderRadius:12, paddingVertical:14, alignItems:'center' }, pressed && {opacity:.9}]}>
          <Text style={{ color:'#fff', fontWeight:'800' }}>Confirm</Text>
        </Pressable>
      </View>
    </Modal>
  );
}
