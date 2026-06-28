import React from 'react';
import { View, Text, Pressable, StyleSheet, Image, SafeAreaView } from 'react-native';
import theme from '../theme';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAFF' }}>
      <View style={styles.hero}>
        <Image source={require('../../assets/moneymove-logo-removebg-preview.png')} style={styles.logo} />
        <Text style={styles.sub}>Fast, simple, secure transfers.</Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.primary} onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.primaryText}>Create an account</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.secondaryText}>I already have an account</Text>
        </Pressable>

        <Text style={styles.legal}>
          • Bank-grade encryption   • No hidden fees{'\n'}
          By continuing, you agree to our <Text style={styles.link} onPress={() => navigation.navigate('Terms')}>Terms</Text> &{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('PrivacyPolicy')}>Privacy</Text>.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems:'center', marginTop: 150, paddingHorizontal:24 },
  logo: { width: 200, height: 200, marginBottom: 10, marginTop:50 },
  sub: { color: theme.colors.sub, marginTop: -50, fontSize: 16, textAlign:'center' },
  actions: { marginTop: 36, paddingHorizontal: 24, gap: 14 },
  primary: { backgroundColor: theme.colors.primary, paddingVertical:14, borderRadius:14, alignItems:'center' },
  primaryText: { color:'#fff', fontWeight:'800', fontSize:16 },
  secondary: { backgroundColor:'#fff', paddingVertical:14, borderRadius:14, alignItems:'center', borderWidth:1, borderColor:'#E5E7EB' },
  secondaryText: { color: theme.colors.text, fontWeight:'800', fontSize:16 },
  legal: { color: theme.colors.sub, textAlign:'center', marginTop:10, lineHeight:20 },
  link: { color: theme.colors.primary, fontWeight:'800' },
});
