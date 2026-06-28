import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import theme from '../theme';
import { formatMoney, shortDateTime } from '../services/format';

export default function TxDetailsScreen() {
  const route = useRoute();
  const tx = route.params?.tx;

  if (!tx) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.title}>No transaction found</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>
        {tx.type === 'received' ? 'Received Transaction' : 'Sent Transaction'}
      </Text>

      <Text style={styles.label}>Amount</Text>
      <Text style={styles.value}>{formatMoney(tx.amount)} USD</Text>

      <Text style={styles.label}>Counterparty</Text>
      <Text style={styles.value}>{tx.counterparty || '—'}</Text>

      <Text style={styles.label}>Date</Text>
      <Text style={styles.value}>{shortDateTime(tx.date)}</Text>

      <Text style={styles.label}>Transaction ID</Text>
      <Text style={styles.value}>{tx.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: theme.colors.bg, padding: 20 },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginBottom: 16 },
  label: { fontSize: 14, color: theme.colors.sub, marginTop: 8 },
  value: { fontSize: 17, color: theme.colors.text, fontWeight: '700' },
});
