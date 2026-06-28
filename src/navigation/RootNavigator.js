import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainStack from './MainStack';

export default function RootNavigator() {
  const { user, initializing } = useContext(AuthContext);

  if (initializing) return null; // prevents flicker while restoring session

  return (
    <NavigationContainer>
      {user ? <MainStack /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
