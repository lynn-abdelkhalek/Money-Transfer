import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native'; 
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';

export default function SignupScreen() {
  const { signup } = useContext(AuthContext);
  const navigation = useNavigation(); 

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError('All fields are required');
      return;
    }

    const result = await signup({ name, email, password });
    if (!result.ok) {
      setError(result.message || 'Error creating account');
    }
  };

  return (
    <View style={styles.wrap}>
      {/* Back button */}
      <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="arrow-back" size={25} color={theme.colors.primary} />
          <Text style={styles.backText}>Back</Text>
        </View>
      </Pressable>

      <Text style={styles.h1}>Create your account</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Pressable style={styles.btnPrimary} onPress={handleSignup}>
        <Text style={styles.btnText}>Create Account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  backBtn: { 
    position: 'absolute', 
    top: 50, 
    left: 20, 
    padding: 10 
  },
  
  h1: { fontSize: 26, fontWeight: '700', marginBottom: 50, marginTop: -60 },
  input: {
    width: '100%',
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
    borderColor: '#ddd',
    borderWidth: 2,
  },
  btnPrimary: {
    backgroundColor: 'rgb(21,137,255)',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    alignItems: 'center'
  },
  btnText: { color: '#fff', fontWeight: '700' },
  error: { color: 'red', marginBottom: 10 },
  backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      marginBottom: 120,
      marginTop: -190,
    }, 
   backText: {
      fontSize: 16,
      color: theme.colors.primary,
      marginLeft: 4,
    },

});
