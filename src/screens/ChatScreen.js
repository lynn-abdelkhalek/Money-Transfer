import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import theme from '../theme';
import { DAILY_LIMIT } from '../config/constants';

const { width } = Dimensions.get('window');
const PRIMARY = 'rgb(21,137,255)';

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: 'Hi! How can we help today?' }
  ]);
  const [text, setText] = useState('');

  const faqs = [
    'How can I send money?',
    'Are there any fees?',
    'How do I add funds?',
    "What\'s the daily limit?"
  ];

  const reply = (t) => {
    const q = t.trim();
    setMessages(m => [...m, { id: Date.now(), from: 'me', text: q }]);

    let a =
      q.toLowerCase().includes('daily') ? `Daily send limit is $${DAILY_LIMIT.toLocaleString()} in this demo.`
      : q.toLowerCase().includes('send')  ? 'Dashboard → Send → fill recipient, amount and note → Send.'
      : q.toLowerCase().includes('fee')   ? 'This demo shows zero fees.'
      : q.toLowerCase().includes('fund')  ? 'Dashboard → Add funds; enter any amount in USD.'
      : "Thanks! We'll get back to you shortly.";

    setMessages(m => [...m, { id: Date.now() + 1, from: 'bot', text: a }]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: width * 0.04, paddingBottom: 60 }}>
        {messages.map(msg => (
          <View
            key={msg.id}
            style={[
              styles.bubble,
              msg.from === 'me' ? styles.me : styles.bot
            ]}
          >
            <Text style={[styles.text, msg.from === 'me' && { color: '#fff' }]}>
              {msg.text}
            </Text>
          </View>
        ))}

        <View style={styles.chipContainer}>
          {faqs.map(f => (
            <Pressable key={f} onPress={() => reply(f)} style={styles.chip}>
              <Text style={styles.chipText}>{f}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Type a message"
          placeholderTextColor="#999"
          style={styles.input}
          value={text}
          onChangeText={setText}
        />
        <Pressable
          style={[styles.send, { opacity: text.trim() ? 1 : 0.5 }]}
          onPress={() => reply(text)}
          disabled={!text.trim()}
        >
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: width * 0.04 }}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FF',
  },

  bubble: {
    padding: width * 0.04,
    borderRadius: 18,
    marginBottom: width * 0.03,
    maxWidth: width * 0.8, // responsive bubble width
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  me: {
    backgroundColor: PRIMARY,
    alignSelf: 'flex-end',
  },

  bot: {
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
  },

  text: {
    color: '#222',
    fontSize: width * 0.035,
    paddingVertical: -2,
  },

  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 17,
    marginBottom: 20,
  },

  chip: {
    backgroundColor: '#E8F1FF',
    paddingVertical: width * 0.02,
    paddingHorizontal: width * 0.04,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(21,137,255,0.35)',
  },

  chipText: {
    color: PRIMARY,
    fontWeight: '700',
    fontSize: width * 0.035,
    paddingHorizontal: 2,
  },

  inputRow: {
    flexDirection: 'row',
    padding: width * 0.03,
    gap: 10,
    alignItems: 'center',
    backgroundColor: '#F5F8FF',
  },

  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: width * 0.03,
    borderRadius: 16,
    fontSize: width * 0.04,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },

  send: {
    backgroundColor: PRIMARY,
    paddingVertical: width * 0.03,
    paddingHorizontal: width * 0.05,
    borderRadius: 14,
  },
});
