// src/screens/DashboardScreen.js
import React, { useContext, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  TextInput,
  RefreshControl,
} from 'react-native';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';
import { TransferContext } from '../context/TransferContext';
import ProgressBar from '../components/ProgressBar';
import AmountSheet from '../components/AmountSheet';
import ProfileSheet from '../components/ProfileSheet';
import { formatMoney, shortDateTime, sumBy } from '../services/format';
import { DAILY_LIMIT } from '../config/constants';

export default function DashboardScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const { balance, addFunds, transactions = [] } = useContext(TransferContext);

  const [hidden, setHidden] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const initials = (user?.name || user?.email || 'U').slice(0, 1).toUpperCase();

  // insights
  const weekAgo = useMemo(() => Date.now() - 7 * 24 * 60 * 60 * 1000, []);
  const sent7d = useMemo(
    () => sumBy(transactions, t => t.type === 'sent' && new Date(t.date).getTime() >= weekAgo),
    [transactions, weekAgo]
  );
  const recv7d = useMemo(
    () =>
      sumBy(transactions, t => t.type === 'received' && new Date(t.date).getTime() >= weekAgo),
    [transactions, weekAgo]
  );

  // daily limit (single source of truth)
  const spendingLimit = DAILY_LIMIT;
  const todaySent = useMemo(
    () =>
      sumBy(
        transactions,
        t => t.type === 'sent' && new Date(t.date).toDateString() === new Date().toDateString()
      ),
    [transactions]
  );
  const limitPct = Math.min(1, todaySent / spendingLimit || 0);

  // search filter
  const filtered = (Array.isArray(transactions) ? transactions : []).filter(t => {
    const needle = (query || '').trim().toLowerCase();
    if (!needle) return true;
    return (
      (t.counterparty || '').toLowerCase().includes(needle) ||
      (t.type || '').toLowerCase().includes(needle)
    );
  });
  const hasTx = filtered.length > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              setTimeout(() => setRefreshing(false), 700); // demo refresh
            }}
            tintColor={theme.colors.primary}
          />
        }
      >
        {/* Top bar */}
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <Image source={require('../../assets/moneymove-logo-removebg-preview.png')} style={styles.logo} />

          </View>

          {/* Avatar → ProfileSheet */}
          
          <Pressable style={styles.avatarWrap} onPress={() => setShowProfile(true)}>
            {user?.profileImage ? (
              <Image
                source={{ uri: user.profileImage }}
                style={{ width: 34, height: 34, borderRadius: 17 }}
              />
            ) : (
              <Text style={styles.avatar}>{initials}</Text>
            )}
            <View style={styles.badge} />
          </Pressable>



        </View>

        {/* Balance card */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Current balance</Text>

          <View style={styles.balanceRow}>
            <Text style={styles.balance}>{hidden ? '•••••' : formatMoney(balance)}</Text>
            <Text style={styles.currency}>USD</Text>
            <Pressable onPress={() => setHidden(s => !s)} style={styles.eyeBtn}>
              <Text style={{ color: theme.colors.sub }}>{hidden ? '👁️' : '🙈'}</Text>
            </Pressable>
          </View>

          <View style={styles.actionsRow}>
            <PrimaryButton
              title="Send"
              onPress={() => navigation.navigate('Send')}
              disabled={balance <= 0}
            />
            <SecondaryButton title="Receive" onPress={() => navigation.navigate('Receive')} />
          </View>

          {/* Quick actions */}
          <View style={styles.quickRow}>
            <QuickAction label="Add funds" onPress={() => setShowAdd(true)} />
            <QuickAction label="Request" onPress={() => navigation.navigate('Receive')} />
          </View>

          {/* Daily limit */}
          <View style={{ marginTop: 12 }}>
            <Text style={styles.limitText}>Daily send limit</Text>
            <ProgressBar value={limitPct} />
            <Text style={styles.limitMeta}>
              {formatMoney(todaySent)} / {formatMoney(spendingLimit)} used today
            </Text>
          </View>
        </View>

        {/* Insights */}
        <View style={styles.insightsCard}>
          <InsightBlock title="Received (7d)" value={`+${formatMoney(recv7d)}`} positive />
          <InsightBlock title="Sent (7d)" value={`-${formatMoney(sent7d)}`} />
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <TextInput
            placeholder="Search transactions (name or type)…"
            placeholderTextColor={theme.colors.sub}
            value={query}
            onChangeText={setQuery}
            style={styles.search}
          />
        </View>

        {/* Recent transactions */}
        <Text style={styles.sectionTitle}>Recent transactions</Text>

        {hasTx ? (
          <View style={{ gap: 12 }}>
            {filtered.slice(0, 20).map(tx => (
              <Pressable
                key={tx.id}
                onPress={() => navigation.navigate('TxDetails', { tx })}
                style={styles.txRow}
              >
                <View
                  style={[
                    styles.txIcon,
                    { backgroundColor: tx.type === 'received' ? '#E8FCEB' : '#FFECEC' },
                  ]}
                >
                  <Text>{tx.type === 'received' ? '⬇️' : '⬆️'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.txTitle}>
                    {tx.type === 'received' ? 'Received from ' : 'Sent to '}
                    <Text style={{ fontWeight: '600' }}>{tx.counterparty || '—'}</Text>
                  </Text>
                  <Text style={styles.txMeta}>{shortDateTime(tx.date)}</Text>
                </View>
                <Text
                  style={[
                    styles.txAmount,
                    { color: tx.type === 'received' ? '#16A34A' : '#DC2626' },
                  ]}
                >
                  {tx.type === 'received' ? '+' : '-'}
                  {formatMoney(tx.amount)}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Text style={{ fontSize: 22 }}>💳</Text>
            </View>
            <Text style={styles.emptyTitle}>No activity yet</Text>
            <Text style={styles.emptySub}>
              Once you send or receive money, your transactions will show here.
            </Text>
            <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
              <PillButton
                label="Send money"
                onPress={() => navigation.navigate('Send')}
                disabled={balance <= 0}
              />
              <PillButton label="Request" onPress={() => navigation.navigate('Receive')} />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Sheets */}
      <AmountSheet
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        onConfirm={n => addFunds(n)}
        title="Top up amount (USD)"
      />

      <ProfileSheet
        visible={showProfile}
        onClose={() => setShowProfile(false)}
        navigation={navigation}
        user={user}
      />
    </SafeAreaView>
  );
}

/* building blocks */
function PrimaryButton({ title, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.primaryBtn,
        disabled && { opacity: 0.5 },
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      <Text style={styles.primaryBtnText}>{title}</Text>
    </Pressable>
  );
}
function SecondaryButton({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.secondaryBtn, pressed && { transform: [{ scale: 0.98 }] }]}
    >
      <Text style={styles.secondaryBtnText}>{title}</Text>
    </Pressable>
  );
}
function QuickAction({ label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.quick}>
      <View style={styles.quickIcon}>
        <Text style={{ fontSize: 14 }}>⚡️</Text>
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
    </Pressable>
  );
}
function InsightBlock({ title, value, positive }) {
  return (
    <View style={styles.insight}>
      <Text style={styles.insightTitle}>{title}</Text>
      <Text style={[styles.insightValue, { color: positive ? '#16A34A' : theme.colors.text }]}>
        {value}
      </Text>
    </View>
  );
}
function PillButton({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.pill, pressed && { opacity: 0.85 }, disabled && { opacity: 0.5 }]}
    >
      <Text style={styles.pillText}>{label}</Text>
    </Pressable>
  );
}

/* styles */
const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: { width: 100, height: 50, borderRadius: 4 },
  appName: { fontSize: 16, fontWeight: '600', color: theme.colors.text },

  avatarWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: { color: '#fff', fontWeight: '800' },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#fff',
  },

  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  cardLabel: { color: theme.colors.sub, fontWeight: '600', marginBottom: 6 },
  balanceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 12 },
  balance: { fontSize: 34, fontWeight: '800', color: theme.colors.text },
  currency: { color: theme.colors.sub, fontWeight: '600' },
  eyeBtn: { marginLeft: 'auto', padding: 8 },
  actionsRow: { flexDirection: 'row', gap: 12, marginTop: 4 },

  primaryBtn: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryBtnText: { color: theme.colors.primary, fontWeight: '700', fontSize: 16 },

  quickRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  quick: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
  },
  quickIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: { color: theme.colors.text, fontWeight: '600' },

  limitText: { color: theme.colors.sub, marginBottom: 6, marginTop: 2 },
  limitMeta: { color: theme.colors.muted, fontSize: 12, marginTop: 6 },

  insightsCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  insight: { flex: 1, backgroundColor: '#F8FAFF', borderRadius: 12, padding: 12 },
  insightTitle: { color: theme.colors.sub, fontWeight: '600', marginBottom: 4 },
  insightValue: { fontSize: 18, fontWeight: '800', color: theme.colors.text },

  searchWrap: { marginTop: 6, marginBottom: 6 },
  search: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: theme.colors.text,
    fontWeight: '600',
  },

  sectionTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text, marginTop: 4 },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: theme.colors.card,
    padding: 14,
    borderRadius: 16,
  },
  txIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  txTitle: { color: theme.colors.text, fontWeight: '600' },
  txMeta: { color: theme.colors.sub, fontSize: 12 },
  txAmount: { fontWeight: '800' },

  empty: { backgroundColor: theme.colors.card, borderRadius: 16, padding: 20, alignItems: 'center' },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EFF1F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: theme.colors.text, marginBottom: 4 },
  emptySub: { color: theme.colors.sub, textAlign: 'center' },

  pill: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#EEF2FF' },
  pillText: { color: theme.colors.primary, fontWeight: '700' },
  avatarImage: { width: 34, height: 34, borderRadius: 17 }

});
