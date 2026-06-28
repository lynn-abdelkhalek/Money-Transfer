// src/screens/LockScreen.js
import React, {useContext, useEffect, useRef, useState} from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { PasscodeContext } from '../features/passcode/PasscodeContext';

const PRIMARY = '#E11D48'; // vivid pink/red like your reference
const BOX_BG  = '#ECF0F4';

export default function LockScreen() {
  const {
    hasPasscode, setPasscode, verifyPasscode,
    biometricAvailable, useBiometricsOnce, resetPasscode
  } = useContext(PasscodeContext);

  const [step, setStep] = useState(hasPasscode ? 'enter' : 'create');
  const [pin, setPin] = useState('');
  const [firstEntry, setFirstEntry] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { setStep(hasPasscode ? 'enter' : 'create'); }, [hasPasscode]);

  useEffect(() => {
    if (pin.length === 4) {
      if (step === 'enter') {
        verifyPasscode(pin).then(ok => {
          if (!ok) {
            Alert.alert('Incorrect', 'Wrong passcode, try again.');
            setPin('');
            inputRef.current?.focus();
          }
        });
      } else if (step === 'create') {
        setFirstEntry(pin);
        setPin('');
        setStep('confirm');
        inputRef.current?.focus();
      } else if (step === 'confirm') {
        if (pin === firstEntry) {
          setPasscode(pin);
          Alert.alert('Passcode set', 'You can enable Face ID later in Settings.');
        } else {
          Alert.alert('Not matching', 'Enter the same 4 digits again.');
        }
        setPin('');
        setStep('enter');
        inputRef.current?.blur();
      }
    }
  }, [pin, step]);

  const Title = step === 'enter' ? 'Enter Passcode' : (step === 'create' ? 'Create Passcode' : 'Confirm Passcode');
  const Subtitle = step === 'enter' ? 'Enter your 4 digit passcode.' : 'Choose a 4 digit passcode.';

  return (
    <KeyboardAvoidingView behavior={Platform.select({ios:'padding',android:undefined})} style={{flex:1, backgroundColor:'#fff'}}>
      <View style={s.container}>
        {/* Top logo */}
        <Image source={require('../../assets/moneymove-logo.png')} style={{width:64, height:64, marginTop:8}} resizeMode="contain" />

        <View style={{marginTop:16, width:'100%'}}>
          <Text style={s.title}>{Title}</Text>
          <Text style={s.subtitle}>{Subtitle}</Text>
        </View>

        {/* Hidden input */}
        <TextInput
          ref={inputRef}
          value={pin}
          onChangeText={setPin}
          keyboardType="number-pad"
          maxLength={4}
          secureTextEntry
          textContentType="oneTimeCode"
          style={{height:0, width:0}}
          autoFocus
        />

        {/* PIN boxes */}
        <Pressable onPress={()=>inputRef.current?.focus()} style={s.boxRow}>
          {[0,1,2,3].map(i=>(
            <View key={i} style={s.box}><Text style={s.dot}>{pin[i] ? '•' : ' '}</Text></View>
          ))}
        </Pressable>

        {/* Quick actions */}
        <View style={s.row}>
          <Pressable onPress={()=>{
            if (!biometricAvailable) { Alert.alert('Not available','Face ID / Fingerprint not set up on this device.'); return; }
            useBiometricsOnce();
          }}>
            <Text style={s.link}>Use Face ID/ Fingerprint</Text>
          </Pressable>

          {step==='enter' && (
            <Pressable onPress={()=>{
              Alert.alert('Forgot passcode?', 'This will reset your passcode and lock settings (you will need to set a new one).', [
                {text:'Cancel', style:'cancel'},
                {text:'Reset', style:'destructive', onPress: () => resetPasscode()}
              ]);
            }}>
              <Text style={[s.link, {opacity:0.8}]}>Forgot Passcode ?</Text>
            </Pressable>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, alignItems:'center', paddingTop:48, paddingHorizontal:24, gap:16 },
  title: { fontSize:32, fontWeight:'800', color: PRIMARY, marginTop:8 },
  subtitle:{ fontSize:18, color:'#475569', marginTop:8 },
  boxRow: { flexDirection:'row', gap:16, marginTop:24 },
  box: { width:76, height:76, borderRadius:22, backgroundColor:BOX_BG, alignItems:'center', justifyContent:'center' },
  dot: { fontSize:36, fontWeight:'bold', color:'#111827' },
  row: { flexDirection:'row', justifyContent:'space-between', width:'100%', marginTop:16 },
  link: { color: PRIMARY, fontSize:16, fontWeight:'600' },
});
