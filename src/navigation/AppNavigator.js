import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeStack from './HomeStack';
import SearchStack from './SearchStack';
import FavoritesStack from './FavoritesStack';
import ProfileStack from './ProfileStack';
import COLORS from '../constants/colors';

const Tab = createBottomTabNavigator();

/**
 * Root navigator. Contains a bottom tab navigator with four tabs:
 * Home, Search, Favorites, Profile. Each tab uses its own native stack
 * navigator so that we can demonstrate parameter passing between screens.
 */
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.inactive,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopColor: COLORS.border,
            height: 64,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          tabBarIcon: ({ color, size, focused }) => {
            const iconMap = {
              HomeTab: focused ? 'home' : 'home-outline',
              SearchTab: focused ? 'search' : 'search-outline',
              FavoritesTab: focused ? 'heart' : 'heart-outline',
              ProfileTab: focused ? 'person' : 'person-outline',
            };
            return (
              <Ionicons
                name={iconMap[route.name]}
                size={size}
                color={color}
              />
            );
          },
        })}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{ title: 'Головна' }}
        />
        <Tab.Screen
          name="SearchTab"
          component={SearchStack}
          options={{ title: 'Пошук' }}
        />
        <Tab.Screen
          name="FavoritesTab"
          component={FavoritesStack}
          options={{ title: 'Обране' }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileStack}
          options={{ title: 'Профіль' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
