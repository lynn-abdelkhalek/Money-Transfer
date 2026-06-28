import React from 'react';
import { ScrollView, Text } from 'react-native';
import theme from '../theme';

export default function PrivacyPolicyScreen() {
  return (
    <ScrollView style={{ flex:1, backgroundColor: theme.colors.bg, padding:16 }}>
      <Text style={{ color: theme.colors.text, fontWeight:'800', fontSize:18, marginBottom:8 }}>
        Privacy Policy
      </Text>
      <Text style={{ color: theme.colors.sub, lineHeight:22 }}>
        We only store the minimum data needed to run your account (name, email, device info).
        Transactions are saved locally for this demo. No data is sold or shared. You can delete
        your account at any time from Support & Settings.
      </Text>
    </ScrollView>
  );
}
