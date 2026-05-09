import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import HomeDetailsScreen from '../screens/HomeDetailsScreen';
import COLORS from '../constants/colors';

const Stack = createNativeStackNavigator();

/**
 * Stack navigator for the Home tab. Demonstrates parameter passing
 * by sending the selected item from HomeScreen to HomeDetailsScreen.
 */
const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.surface,
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Головна' }}
    />
    <Stack.Screen
      name="HomeDetails"
      component={HomeDetailsScreen}
      options={({ route }) => ({ title: route.params?.item?.title || 'Деталі' })}
    />
  </Stack.Navigator>
);

export default HomeStack;
