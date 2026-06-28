// src/screens/LoginScreen.js
import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { PasscodeContext } from '../features/passcode/PasscodeContext';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { useNavigation } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login } = useContext(AuthContext);
  const { hasPasscode, lock, biometricAvailable, enableBiometrics, useBiometricsOnce } =
    useContext(PasscodeContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Check if Face ID is actually enrolled on the device
  const checkBiometricEnrolled = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    return hasHardware && enrolled;
  };

  const handleEnableBiometrics = async () => {
    try {
      const enrolled = await checkBiometricEnrolled();
      if (!enrolled) {
        Alert.alert('Face ID not set up', 'Please set up Face ID or Touch ID on your device first.');
        return;
      }

      // Enable biometrics in context & AsyncStorage
      await enableBiometrics(true);

      // Immediately try Face ID
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Verify your identity',
        fallbackEnabled: true, // set to false if you strictly want Face ID only
      });

      if (result.success) {
        Alert.alert('Face ID verified!', 'You are now logged in using Face ID.');
      } else {
        Alert.alert('Face ID enabled', 'You can now use Face ID next time.');
      }
    } catch (e) {
      console.error('Failed to enable biometrics', e);
      Alert.alert('Error', 'Could not enable Face ID.');
    }
  };

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    const result = await login(email, password);

    if (!result.ok) {
      setError(result.message || 'Invalid email or password');
      return;
    }

    // Successful login: prompt to enable Face ID if available
    if (biometricAvailable) {
      Alert.alert(
        'Enable Face ID?',
        'Would you like to enable Face ID for faster login?',
        [
          { text: 'No', style: 'cancel' },
          { text: 'Yes', onPress: handleEnableBiometrics },
        ]
      );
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

      <Text style={styles.h1}>Login</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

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

      <Pressable style={styles.btnPrimary} onPress={handleLogin}>
        <Text style={styles.btnText}>Sign In</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  h1: { fontSize: 26, fontWeight: '700', marginBottom: 80, marginTop: -100 },
  input: {
    width: '100%',
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  btnPrimary: {
    backgroundColor: 'rgb(21,137,255)',
    padding: 18,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700' },
  error: { color: 'red', marginBottom: 10 },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 5,
    zIndex: 10,
  },
  backText: {
    fontSize: 16,
    color: theme.colors.primary,
    marginLeft: 4,
  },
});
