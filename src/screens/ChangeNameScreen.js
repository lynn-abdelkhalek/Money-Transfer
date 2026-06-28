import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import theme from '../theme';

export default function ChangeNameScreen({ navigation }) {
  const { user, setUser } = useContext(AuthContext) || {};
  const [name, setName] = useState(user?.name || '');

  const save = () => {
    if (!name.trim()) return Alert.alert('Please enter a name');
    if (setUser) setUser({ ...(user || {}), name: name.trim() });
    Alert.alert('Saved', 'Your name was updated.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
  };

  return (
    <View style={{ flex:1, backgroundColor: theme.colors.bg, padding:16 }}>
      <Text style={{ color: theme.colors.sub, marginBottom: 8 }}>Public name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        style={{ backgroundColor:'#fff', borderRadius:12, paddingHorizontal:12, paddingVertical:12 }}
      />
      <Pressable onPress={save}
        style={({ pressed }) => [
          { backgroundColor: theme.colors.primary, paddingVertical: 14, borderRadius: 12, alignItems:'center', marginTop: 14 },
          pressed && { opacity: 0.95 }
        ]}>
        <Text style={{ color:'#fff', fontWeight:'800' }}>Save</Text>
      </Pressable>
    </View>
  );
}
