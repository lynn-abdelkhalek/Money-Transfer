import React, { useContext, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, Clipboard, Dimensions, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { AuthContext } from '../context/AuthContext';
import { TransferContext } from '../context/TransferContext';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

const { width, height } = Dimensions.get('window');

export default function ReceiveMoneyScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const { receiveMoney, requestMoney, balance, transactions } = useContext(TransferContext);
  const [reqAmount, setReqAmount] = useState('');
  const [note, setNote] = useState('');

  const payload = (() => {
    const base = `mm://pay?to=${encodeURIComponent(user?.email || '')}`;
    const a = reqAmount ? `&amount=${encodeURIComponent(reqAmount)}` : '';
    const n = note ? `&note=${encodeURIComponent(note)}` : '';
    return base + a + n;
  })();

  const handleShareRequest = () => {
    Alert.alert('Request sent', 'Your request code has been shared.');
    requestMoney({ amount: reqAmount, note });
    Clipboard.setString(payload);
    setReqAmount('');
    setNote('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.container, { minHeight: height, paddingHorizontal: width * 0.05, paddingVertical: height * 0.03 }]}>
        {/* Back */}
        <Pressable style={[styles.backButton, { top: Platform.OS === 'ios' ? height * 0.05 : height * 0.02, left: width * 0.04 }]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={width * 0.07} color={theme.colors.primary} />
          <Text style={[styles.backText, { fontSize: width * 0.04 }]}>Back</Text>
        </Pressable>

        <Text style={[styles.title, { fontSize: width * 0.075, marginBottom: height * 0.01 }]}>Request Money</Text>
        <Text style={[styles.subtitle, { fontSize: width * 0.04, marginBottom: height * 0.025 }]}>Let others scan the QR code to pay you</Text>

        <View style={[styles.qrWrap, { padding: width * 0.04, marginBottom: height * 0.03 }]}>
          <QRCode value={payload} size={width * 0.45} />
        </View>

        <View style={[styles.formWrap, { gap: height * 0.015 }]}>
          <AppInput
            label="Request amount (optional)"
            placeholder="0.00"
            keyboardType="numeric"
            value={reqAmount}
            onChangeText={setReqAmount}
          />
          <AppInput
            label="Note (optional)"
            placeholder="Coffee, ticket, ..."
            value={note}
            onChangeText={setNote}
          />
          <AppButton
            title="Share request (QR updates above)"
            onPress={handleShareRequest}
          />

          <Text style={{ marginTop: height * 0.015, fontSize: width * 0.045, fontWeight: '600' }}>
            Balance: ${balance}
          </Text>

          {transactions[0] && (
            <Text style={{ marginTop: height * 0.01, fontSize: width * 0.035 }}>
              Latest Tx: {transactions[0].type} ${transactions[0].amount} - {transactions[0].note || '—'}
            </Text>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  backText: { color: theme.colors.primary, marginLeft: 4 },
  title: { fontWeight: 'bold', color: theme.colors.primary, textAlign: 'center' },
  subtitle: { color: theme.colors.sub || '#555', textAlign: 'center' },
  qrWrap: { backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  formWrap: { width: '100%' },
});
