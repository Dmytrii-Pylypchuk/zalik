import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import COLORS from '../constants/colors';

const Stack = createNativeStackNavigator();

/**
 * Stack navigator for the Profile tab. Passes the user object as
 * parameters from ProfileScreen to EditProfileScreen and back via
 * the navigation `setParams` mechanism.
 */
const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORS.primary },
      headerTintColor: COLORS.surface,
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: 'Профіль' }}
    />
    <Stack.Screen
      name="EditProfile"
      component={EditProfileScreen}
      options={{ title: 'Редагування профілю' }}
    />
  </Stack.Navigator>
);

export default ProfileStack;
