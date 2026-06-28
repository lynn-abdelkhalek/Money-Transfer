import React, { useState, useContext } from "react";
import { View, Text, StyleSheet, TextInput, Alert } from "react-native";
import AppButton from "../components/AppButton";
import theme from "../theme";
import { AuthContext } from "../context/AuthContext";
import { useNavigation } from '@react-navigation/native';

export default function CreatePasscodeScreen() {
    
  const navigation = useNavigation();
  const { setUser, user } = useContext(AuthContext);

  const [passcode, setPasscode] = useState("");
  const [confirmPasscode, setConfirmPasscode] = useState("");

  const handleSave = () => {
    if (passcode.length !== 6) {
      Alert.alert("Passcode must be 6 digits");
      return;
    }

    if (passcode !== confirmPasscode) {
      Alert.alert("Passcodes do not match");
      return;
    }

    // Update user with passcode
    setUser({
      ...user,
      hasPasscode: true,
      passcode: passcode,
    });

    Alert.alert("Success", "Passcode created!", [
      {
        text: "OK",
        onPress: () => navigation.replace("Login"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Passcode</Text>
      <Text style={styles.sub}>Enter a 6-digit passcode</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={6}
        secureTextEntry
        value={passcode}
        onChangeText={setPasscode}
      />

      <Text style={styles.sub}>Confirm Passcode</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={6}
        secureTextEntry
        value={confirmPasscode}
        onChangeText={setConfirmPasscode}
      />

      <AppButton title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.primary,
    marginBottom: 15,
    textAlign: "center",
  },
  sub: {
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
    color: "#666",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    fontSize: 20,
    textAlign: "center",
    letterSpacing: 10,
  },
});
