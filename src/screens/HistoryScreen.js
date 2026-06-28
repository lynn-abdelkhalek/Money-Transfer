import React, { useContext, useMemo, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import { TransferContext } from '../context/TransferContext';
import AppButton from '../components/AppButton';
import theme from '../theme';

export default function HistoryScreen() {
  const { transactions = [] } = useContext(TransferContext);
  const [tab, setTab] = useState('all'); // 'all' | 'sent' | 'received'

  const data = useMemo(() => {
    const arr = Array.isArray(transactions) ? transactions : [];
    if (tab === 'sent') return arr.filter(t => t.type === 'sent');
    if (tab === 'received') return arr.filter(t => t.type === 'received');
    return arr;
  }, [transactions, tab]);

  const Tab = ({ label, value }) => (
    <AppButton
      small
      variant={tab === value ? 'primary' : 'ghost'}
      title={label}
      onPress={() => setTab(value)}
      style={{ flex: 1, marginRight: 8 }}
    />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Title */}
        <Text style={styles.title}>Transaction History</Text>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Tab label="All" value="all" />
          <Tab label="Sent" value="sent" />
          <Tab label="Received" value="received" />
        </View>

        {/* Transactions list */}
        {data.length === 0 ? (
          <Text style={styles.emptyText}>No transactions yet.</Text>
        ) : (
          <FlatList
            data={data}
            keyExtractor={item => item.id}
            contentContainerStyle={{ paddingBottom: 20, marginTop: 8 }}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: item.type === 'received' ? '#E8FFF0' : '#FFF2F2' },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.txTitle}>
                    {item.type === 'received' ? 'Received from ' : 'Sent to '}
                    <Text style={{ fontWeight: '600' }}>{item.counterparty || '—'}</Text>
                  </Text>
                  <Text style={styles.txMeta}>{new Date(item.date).toLocaleString()}</Text>
                </View>
                <Text
                  style={[
                    styles.amount,
                    { color: item.type === 'received' ? '#16A34A' : '#DC2626' },
                  ]}
                >
                  {item.type === 'received' ? '+' : '-'}${item.amount.toFixed(2)}
                </Text>
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 24, // top spacing for nice alignment
  },
  title: {
  fontSize: 28,
  fontWeight: '800',
  color: 'rgb(21,137,255)',
  marginBottom: 40,
  marginTop: 30,
  textAlign: 'center', // center horizontally
},

  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  emptyText: {
    color: theme.colors.sub,
    marginTop: 20,
    textAlign: 'center',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  txTitle: { color: '#0F172A', fontWeight: '600', fontSize: 16 },
  txMeta: { color: '#94A3B8', fontSize: 12, marginTop: 2 },
  amount: { fontWeight: '800', marginLeft: 12, fontSize: 16 },
});
