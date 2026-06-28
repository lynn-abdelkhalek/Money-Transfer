import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import DashboardScreen from '../screens/DashboardScreen';
import SendMoneyScreen from '../screens/SendMoneyScreen';
import ReceiveMoneyScreen from '../screens/ReceiveMoneyScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SupportScreen from '../screens/SupportScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
return (
<Tab.Navigator
screenOptions={({ route }) => ({
headerShown: false,
tabBarIcon: ({ focused, color, size }) => {
let iconName;


      if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';  
      else if (route.name === 'Send') iconName = focused ? 'send' : 'send-outline';  
      else if (route.name === 'Receive') iconName = focused ? 'download' : 'download-outline';  
      else if (route.name === 'History') iconName = focused ? 'time' : 'time-outline';  
      else if (route.name === 'Support') iconName = focused ? 'help-circle' : 'help-circle-outline';  

      return <Ionicons name={iconName} size={size} color={color} />;  
    },  
    tabBarActiveTintColor: 'rgb(21,137,255)',  
    tabBarInactiveTintColor: 'gray',  
  })}  
>  
  <Tab.Screen name="Dashboard" component={DashboardScreen} />  
  <Tab.Screen name="Send" component={SendMoneyScreen} />  
  <Tab.Screen name="Receive" component={ReceiveMoneyScreen} />  
  <Tab.Screen name="History" component={HistoryScreen} />  
  <Tab.Screen name="Support" component={SupportScreen} />  
</Tab.Navigator>  


);
}
