import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';

import StoriesScreen from '../screens/StoriesScreen';
import RiddlesScreen from '../screens/RiddlesScreen';
import ArithmeticScreen from '../screens/ArithmeticScreen';
import CollectionScreen from '../screens/CollectionScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Loader"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />

      <Stack.Screen name="Stories" component={StoriesScreen} />
      <Stack.Screen name="Riddles" component={RiddlesScreen} />
      <Stack.Screen name="Arithmetic" component={ArithmeticScreen} />
      <Stack.Screen name="Collection" component={CollectionScreen} />
    </Stack.Navigator>
  );
}
