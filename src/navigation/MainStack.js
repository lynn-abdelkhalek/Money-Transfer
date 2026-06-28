import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';

// extras
import ChatScreen from '../screens/ChatScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import TermsScreen from '../screens/TermsScreen';
import ChangeNameScreen from '../screens/ChangeNameScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import TxDetailsScreen from '../screens/TxDetailsScreen';
import ViewProfileScreen from '../screens/ViewProfileScreen';



const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown:false }} />
      <Stack.Screen name="Chat" component={ChatScreen} options={{ title:'Live Chat' }} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} options={{ title:'Privacy Policy' }} />
      <Stack.Screen name="Terms" component={TermsScreen} options={{ title:'Terms of Service' }} />
      <Stack.Screen name="ViewProfile" component={ViewProfileScreen} />
    

      <Stack.Screen
        name="ChangeName"
        component={ChangeNameScreen}
        options={{
          title: 'Change Name',
          headerBackVisible: false,
          headerRight: () => (
            <Pressable onPress={() => navigation.goBack()} style={{ marginRight: 12 }}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.primary} />
            </Pressable>
          ),
      }}

/>

      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title:'Change Password' }} />
      <Stack.Screen name="TxDetails" component={TxDetailsScreen} options={{ title:'Transaction' }} />
    </Stack.Navigator>
  );
}
