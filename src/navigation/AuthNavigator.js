import React from 'react';
import { Text, Pressable } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import CreatePasscodeScreen from "../screens/CreatePasscodeScreen";
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen   from '../screens/LoginScreen';
import SignupScreen  from '../screens/SignupScreen';

const Stack = createNativeStackNavigator();
const themeBlue = 'rgb(21,137,255)';

export default function AuthNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Welcome" 
      component={WelcomeScreen} options={{ headerShown:false }} />

      <Stack.Screen 
      name="Login"   
      component={LoginScreen} 
       options={{headerShown: false }}
      />

      <Stack.Screen name="Signup"  component={SignupScreen} options={{headerShown: false }} 
        
      />

      
    </Stack.Navigator>
  );
}
