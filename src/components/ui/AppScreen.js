import React from 'react';
import { SafeAreaView, View } from 'react-native';
import theme from '../../theme';

export default function AppScreen({ children, style }) {
  return (
    <SafeAreaView style={{ flex:1, backgroundColor: theme.colors.bg }}>
      <View style={[{ flex:1, padding: theme.spacing(2) }, style]}>{children}</View>
    </SafeAreaView>
  );
}
