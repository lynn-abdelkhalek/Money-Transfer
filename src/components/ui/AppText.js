import React from 'react';
import { Text } from 'react-native';
import theme from '../../theme';

export default function AppText({ variant='body', style, ...rest }) {
  return <Text style={[theme.typography[variant] || theme.typography.body, style]} {...rest} />;
}
