// App.js
import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import TransferProvider from './src/context/TransferContext';
import { PasscodeProvider } from './src/features/passcode/PasscodeContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <TransferProvider>
        <PasscodeProvider>
          <RootNavigator />
        </PasscodeProvider>
      </TransferProvider>
    </AuthProvider>
  );
}
