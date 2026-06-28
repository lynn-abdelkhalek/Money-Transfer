import React from 'react';
import { ScrollView, Text } from 'react-native';
import theme from '../theme';

export default function TermsScreen() {
  return (
    <ScrollView style={{ flex:1, backgroundColor: theme.colors.bg, padding:16 }}>
      <Text style={{ color: theme.colors.text, fontWeight:'800', fontSize:18, marginBottom:8 }}>
        Terms of Service
      </Text>
      <Text style={{ color: theme.colors.sub, lineHeight:22 }}>
        This app is a demo wallet for educational purposes. Do not use for real money transfers.
        By using it you agree to our fair-use rules and accept that balances are simulated.
      </Text>
    </ScrollView>
  );
}
