import React, { useContext, useState } from 'react';
import { ScrollView, View, Text, Pressable, Linking, Alert, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';

function Row({ title, onPress, danger, icon }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.9 }]}
    >
      <Text style={styles.rowIcon}>{icon || ' '}</Text>
      <Text style={[styles.rowText, danger && { color: '#DC2626' }]}>{title}</Text>
    </Pressable>
  );
}

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.faqItem}>
      <Pressable onPress={() => setOpen(o => !o)} style={styles.faqHead}>
        <Text style={styles.faqQ}>{q}</Text>
        <Text style={styles.faqArrow}>{open ? '▾' : '▸'}</Text>
      </Pressable>
      {open && <Text style={styles.faqA}>{a}</Text>}
    </View>
  );
}

export default function SupportScreen() {
  const navigation = useNavigation();
  const { logout } = useContext(AuthContext);

  const mail = () => {
    const to = 'support@moneymove.example';
    const subject = encodeURIComponent('MoneyMove Support');
    const body = encodeURIComponent('Hi MoneyMove team,\n\nI need help with...');
    Linking.openURL(`mailto:${to}?subject=${subject}&body=${body}`);
  };

  const confirmDelete = () => {
    Alert.alert(
      'Delete account',
      'This will remove your local account and transactions.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Deleted', 'Demo account deleted (stub).') },
      ]
    );
  };

  return (
    <ScrollView
        style={{ flex: 1, backgroundColor: '#F8FAFF' }}
        contentContainerStyle={{ padding: 16, paddingBottom: 40, marginTop: 20 }}
      >


      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Support & Settings</Text>
        <Text style={styles.cardSub}>FAQs, contact, and account actions.</Text>
      </View>

      {/* FAQs */}
      <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
      <FAQ q="How can I send money?"
           a="Dashboard → Send → fill recipient, amount and note → Send. Self-payments are blocked and you must have balance." />
      <FAQ q="Are there any fees?"
           a="This demo shows zero fees. A real app would display any fee before confirmation." />
      <FAQ q="How do I add funds?"
           a="Dashboard → Add funds. Enter any amount in USD (demo wallet updates instantly)." />
      <FAQ q="Is my data secure?"
           a="In this demo, data is stored on-device. A production app would use encryption, biometrics, and secure APIs." />

      {/* Contact */}
      <Text style={styles.sectionTitle}>Contact Us</Text>
      <Row title="Email Support" icon="✉️" onPress={mail} />
      <Row title="Live Chat" icon="💬" onPress={() => navigation.navigate('Chat')} />

      {/* Account Settings */}
      
      <Text style={styles.sectionTitle}>Account Settings</Text>
      <Row title="Change Name" icon="👤" onPress={() => navigation.navigate('ChangeName')} />
      <Row title="Change Password" icon="🔒" onPress={() => navigation.navigate('ChangePassword')} />
      <Row title="Delete Account" icon="🗑️" danger onPress={confirmDelete} />

      {/* Legal & Security */}
      <Text style={styles.sectionTitle}>Legal & Security</Text>
      <Row title="Privacy Policy" icon="✅" onPress={() => navigation.navigate('PrivacyPolicy')} />
      <Row title="Terms of Service" icon="📄" onPress={() => navigation.navigate('Terms')} />

      {/* Logout */}
      <Pressable style={({ pressed }) => [styles.logout, pressed && { opacity: 0.95 }]} onPress={logout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  contentContainer: { padding: 16, paddingBottom: 40, marginTop: 20 },

  screenTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: 'rgb(21,137,255)',
    textAlign: 'center',
    marginBottom: 16,
    marginTop: 30,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    marginTop: 30,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: 'rgb(21,137,255)' },
  cardSub: { color: '#6B7280', marginTop: 4 },

  sectionTitle: { marginTop: 24, marginBottom: 8, fontSize: 20, fontWeight: '800', color: '#111827' },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  rowIcon: { fontSize: 18 },
  rowText: { color: '#111827', fontWeight: '700' },

  faqItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    marginBottom: 10,
    overflow: 'hidden',
  },
  faqHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQ: { color: '#111827', fontWeight: '800' },
  faqArrow: { color: '#6B7280' },
  faqA: { color: '#6B7280', paddingHorizontal: 16, paddingBottom: 14 },

  logout: {
    marginTop: 24,
    backgroundColor: 'rgb(21,137,255)',
    borderRadius: 16,
    alignItems: 'center',
    padding: 16,
  },
  logoutText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
