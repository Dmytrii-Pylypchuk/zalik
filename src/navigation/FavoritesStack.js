import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FavoritesScreen from '../screens/FavoritesScreen';
import FavoritesDetailsScreen from '../screens/FavoritesDetailsScreen';
import COLORS from '../constants/colors';

const Stack = createNativeStackNavigator();

/**
 * Stack navigator for the Favorites tab.
 */
const FavoritesStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.surface,
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="Favorites"
      component={FavoritesScreen}
      options={{ title: 'Обране' }}
    />
    <Stack.Screen
      name="FavoritesDetails"
      component={FavoritesDetailsScreen}
      options={({ route }) => ({ title: route.params?.item?.title || 'Обране' })}
    />
  </Stack.Navigator>
);

export default FavoritesStack;
