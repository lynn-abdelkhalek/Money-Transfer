// src/features/passcode/PasscodeContext.js
import React, {createContext, useEffect, useState, useCallback} from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PASSCODE_KEY = 'mm.passcode.v1';
const BIOMETRIC_KEY = 'mm.biometric.enabled.v1';

export const PasscodeContext = createContext();

export function PasscodeProvider({children}) {
  const [isLocked, setIsLocked] = useState(true);
  const [hasPasscode, setHasPasscode] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  // check what exists
  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(PASSCODE_KEY);
      setHasPasscode(!!stored);
      const enabled = await AsyncStorage.getItem(BIOMETRIC_KEY);
      setBiometricEnabled(enabled === '1');
      const hw = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setBiometricAvailable(hw && enrolled);
    })();
  }, []);

  const lock = useCallback(() => setIsLocked(true), []);
  const unlock = useCallback(() => setIsLocked(false), []);

  const setPasscode = async (pin) => {
    await AsyncStorage.setItem(PASSCODE_KEY, pin);
    setHasPasscode(true);
  };

  const verifyPasscode = async (pin) => {
    const saved = await AsyncStorage.getItem(PASSCODE_KEY);
    const ok = saved && pin === saved;
    if (ok) unlock();
    return ok;
  };

  const useBiometricsOnce = async () => {
    if (!biometricAvailable) return false;
    const r = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Unlock MoneyMove',
      fallbackEnabled: true,
    });
    if (r.success) unlock();
    return r.success;
  };

  const enableBiometrics = async (enabled) => {
    setBiometricEnabled(enabled);
    await AsyncStorage.setItem(BIOMETRIC_KEY, enabled ? '1' : '0');
  };

  const resetPasscode = async () => {
    await AsyncStorage.removeItem(PASSCODE_KEY);
    setHasPasscode(false);
    setIsLocked(true);
  };

  return (
    <PasscodeContext.Provider
      value={{
        isLocked, hasPasscode, biometricAvailable, biometricEnabled,
        lock, unlock, setPasscode, verifyPasscode,
        useBiometricsOnce, enableBiometrics, resetPasscode
      }}
    >
      {children}
    </PasscodeContext.Provider>
  );
}
