import React from 'react';


import RootNavigator from './src/app/navigation/RootNavigation';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';



const Tab = createBottomTabNavigator();


export default function App() {
  return <NavigationContainer><RootNavigator /></ NavigationContainer>
}
