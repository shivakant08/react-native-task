import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import CounterScreen from './screens/CounterScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import PostDetailsScreen from './screens/PostDetailsScreen.jsx';
import PostListScreen from './screens/PostListScreen.jsx';

const Stack = createNativeStackNavigator();

export default function Index() {
  return (
    
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Posts" component={PostListScreen} />
        <Stack.Screen name="Details" component={PostDetailsScreen} />
        <Stack.Screen name="Counter" component={CounterScreen} />
      </Stack.Navigator>
    
  );
}
