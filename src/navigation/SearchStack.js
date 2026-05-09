import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SearchScreen from '../screens/SearchScreen';
import SearchResultsScreen from '../screens/SearchResultsScreen';
import COLORS from '../constants/colors';

const Stack = createNativeStackNavigator();

/**
 * Stack navigator for the Search tab. Sends the user query and selected
 * category from SearchScreen to SearchResultsScreen as parameters.
 */
const SearchStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.surface,
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="Search"
      component={SearchScreen}
      options={{ title: 'Пошук' }}
    />
    <Stack.Screen
      name="SearchResults"
      component={SearchResultsScreen}
      options={({ route }) => ({
        title: route.params?.query
          ? `Результати: "${route.params.query}"`
          : 'Результати пошуку',
      })}
    />
  </Stack.Navigator>
);

export default SearchStack;
