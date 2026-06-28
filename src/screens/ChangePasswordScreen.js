import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import theme from '../theme';

export default function ChangePasswordScreen({ navigation }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');

  const save = () => {
    if (!next || next.length < 6) return Alert.alert('Password must be at least 6 chars');
    if (next !== repeat) return Alert.alert('New passwords do not match');
    // Demo only – we just show success (no backend)
    Alert.alert('Password changed', 'Your password was updated.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  const box = { backgroundColor:'#fff', borderRadius:12, paddingHorizontal:12, paddingVertical:12, marginBottom:10 };

  return (
    <View style={{ flex:1, backgroundColor: theme.colors.bg, padding:16 }}>
      <TextInput value={current} onChangeText={setCurrent} secureTextEntry placeholder="Current password" style={box}/>
      <TextInput value={next} onChangeText={setNext} secureTextEntry placeholder="New password" style={box}/>
      <TextInput value={repeat} onChangeText={setRepeat} secureTextEntry placeholder="Repeat new password" style={box}/>
      <Pressable onPress={save}
        style={({ pressed }) => [
          { backgroundColor: theme.colors.primary, paddingVertical: 14, borderRadius: 12, alignItems:'center', marginTop: 6 },
          pressed && { opacity: 0.95 }
        ]}>
        <Text style={{ color:'#fff', fontWeight:'800' }}>Save</Text>
      </Pressable>
    </View>
  );
}
