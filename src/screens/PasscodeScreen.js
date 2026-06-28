import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { PasscodeContext } from '../features/passcode/PasscodeContext';

export default function PasscodeScreen() {
  const { verifyPasscode, useBiometricsOnce, unlock, biometricAvailable } = useContext(PasscodeContext);
  const [pin, setPin] = useState('');

  useEffect(() => {
    // Try biometrics automatically
    if (biometricAvailable) useBiometricsOnce();
  }, []);

  const handleUnlock = async () => {
    const ok = await verifyPasscode(pin);
    if (!ok) Alert.alert('Incorrect passcode!');
    // If ok, context sets isLocked = false → RootNavigator re-renders → MainStack shows
  };

  const handleEnableBiometrics = async () => {
  try {
    const enrolled = await checkBiometricEnrolled();
    if (!enrolled) {
      Alert.alert('Face ID not set up', 'Please set up Face ID on your device first.');
      return;
    }

    await enableBiometrics(true);

    const success = await useBiometricsOnce();
    if (success) {
      Alert.alert('Face ID verified!', 'You are now logged in using Face ID.');
    } else {
      Alert.alert('Face ID enabled', 'You can now use Face ID next time.');
    }
  } catch (e) {
    console.error('Failed to enable biometrics', e);
    Alert.alert('Error', 'Could not enable Face ID.');
  }
};


  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Enter Passcode:</Text>
      <TextInput
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        secureTextEntry
        style={{ borderWidth: 1, padding: 8, width: 100, textAlign: 'center', marginVertical: 8 }}
      />
      <Button title="Unlock" onPress={handleUnlock} />
      {biometricAvailable && <Button title="Use Biometrics" onPress={handleBiometrics} />}
    </View>
  );
}
