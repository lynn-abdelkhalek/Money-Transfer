import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function TransactionDetailsScreen({ route }) {
  const { tx } = route.params || {};
  if (!tx) return <View style={styles.wrap}><Text>No transaction.</Text></View>;

  return (
    <View style={[styles.wrap, { backgroundColor: theme.colors.bg }]}>
      <View style={styles.card}>
        <Text style={styles.title}>Transaction</Text>
        <Row k="Type"        v={tx.type === 'received' ? 'Received' : 'Sent'} />
        <Row k="Amount"      v={`${tx.type === 'received' ? '+' : '-'}$${tx.amount.toFixed(2)}`} />
        <Row k="Counterparty" v={tx.counterparty || '—'} />
        <Row k="Date"        v={new Date(tx.date).toLocaleString()} />
        <Row k="Note"        v={tx.note || '—'} />
        <Row k="ID"          v={String(tx.id)} />
      </View>
    </View>
  );
}

function Row({ k, v }) {
  return (
    <View style={styles.row}>
      <Text style={styles.k}>{k}</Text>
      <Text style={styles.v}>{v}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16 },
  card: {
    backgroundColor: theme.colors.card, borderRadius: 16, padding: 16,
    shadowColor:'#000', shadowOpacity:0.05, shadowRadius:10, elevation:2
  },
  title: { fontSize: 20, fontWeight: '800', color: theme.colors.text, marginBottom: 10 },
  row: { flexDirection:'row', justifyContent:'space-between', paddingVertical: 8 },
  k: { color: theme.colors.sub, fontWeight: '700' },
  v: { color: theme.colors.text, fontWeight: '700' },
});
