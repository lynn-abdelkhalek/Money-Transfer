import React, { useContext, useState } from 'react';
import { View, Alert, Text, StyleSheet, ScrollView, Pressable, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import theme from '../theme';
import { TransferContext } from '../context/TransferContext';
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function SendMoneyScreen() {
  const navigation = useNavigation();
  const { user } = useContext(AuthContext);
  const { balance, sendToUser } = useContext(TransferContext);

  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  const onSend = async () => {
    const recipient = (to || '').trim().toLowerCase();
    if (!recipient) return Alert.alert('Missing recipient', 'Enter an email or phone.');
    if (!amount || Number(amount) <= 0) return Alert.alert('Invalid amount');
    if (recipient === user?.email.toLowerCase()) return Alert.alert('Invalid recipient', "You can't send money to yourself");
    if (Number(amount) > balance) return Alert.alert('Insufficient funds');

    try {
      await sendToUser({ amount, toEmail: recipient, note });
      Alert.alert('Success', `Sent $${Number(amount).toFixed(2)} to ${recipient}`);
      setTo('');
      setAmount('');
      setNote('');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={[styles.wrap, { minHeight: height, paddingHorizontal: width * 0.05, paddingVertical: height * 0.03 }]}>
        {/* Title */}
        <Text style={[styles.title, { fontSize: width * 0.075, marginBottom: height * 0.01 }]}>Send Money</Text>
        <Text style={[styles.subtitle, { fontSize: width * 0.045, marginBottom: height * 0.025 }]}>
          Balance: <Text style={styles.balance}>{Number(balance).toFixed(2)} USD</Text>
        </Text>

        <AppInput
          label="Recipient"
          placeholder="email or phone"
          value={to}
          onChangeText={setTo}
          inputStyle={[styles.input, { paddingVertical: height * 0.018, fontSize: width * 0.04 }]}
        />
        <AppInput
          label="Amount"
          placeholder="0.00"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          inputStyle={[styles.input, { paddingVertical: height * 0.018, fontSize: width * 0.04 }]}
        />
        <AppInput
          label="Note (optional)"
          placeholder="Dinner, thanks!"
          value={note}
          onChangeText={setNote}
          inputStyle={[styles.input, { paddingVertical: height * 0.018, fontSize: width * 0.04 }]}
        />

        <AppButton
          title="Send Money"
          onPress={onSend}
          disabled={balance <= 0}
          style={[styles.button, { paddingVertical: height * 0.02 }]}
          textStyle={[styles.buttonText, { fontSize: width * 0.045 }]}
        />
      </ScrollView>

      {/* Back Button fixed at top-left */}
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={width * 0.07} color={theme.colors.primary} />
        <Text style={[styles.backText, { fontSize: width * 0.04 }]}>Back</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexGrow: 1,
    backgroundColor: theme.colors.bg,
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    color: 'rgb(21,137,255)',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  balance: {
    fontWeight: 'bold',
    color: 'green',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: 'rgb(21,137,255)',
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    fontWeight: '600',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    color: theme.colors.primary,
    marginLeft: 4,
  },
});
