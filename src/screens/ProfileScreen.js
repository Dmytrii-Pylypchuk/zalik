import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import COLORS from '../constants/colors';

/**
 * Profile screen — shows the current user information and provides
 * a button that navigates to EditProfileScreen with the user data
 * passed as a parameter. The updated profile is returned via
 * `route.params.updatedUser`.
 */
const ProfileScreen = ({ navigation, route }) => {
  const [user, setUser] = useState({
    name: 'Дмитрій Пилипчук',
    email: 'dimapilipchuk@knu.ua',
    role: 'Студент',
    course: '4 курс',
    speciality: '123 «Комп\'ютерна інженерія»',
  });

  useEffect(() => {
    if (route.params?.updatedUser) {
      setUser(route.params.updatedUser);
      navigation.setParams({ updatedUser: undefined });
    }
  }, [route.params?.updatedUser, navigation]);

  const handleEdit = () => {
    navigation.navigate('EditProfile', { user });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarBlock}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.name.split(' ').map((p) => p[0]).join('').slice(0, 2)}
            </Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.infoCard}>
          <InfoRow icon="person-outline" label="Роль" value={user.role} />
          <InfoRow icon="school-outline" label="Курс" value={user.course} />
          <InfoRow icon="library-outline" label="Спеціальність" value={user.speciality} />
        </View>

        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <Ionicons name="create-outline" size={18} color={COLORS.surface} />
          <Text style={styles.editText}>Редагувати профіль</Text>
        </TouchableOpacity>

        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>Про додаток</Text>
          <Text style={styles.aboutText}>
            Демонстраційний додаток для залікової роботи з курсу
            «Розробка інтерфейсів користувача». Реалізує нижню навігацію
            на чотири вкладки та передачу параметрів між екранами.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={18} color={COLORS.primary} />
    <View style={styles.infoTextBlock}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  avatarBlock: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: COLORS.surface,
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  email: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoTextBlock: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  infoValue: {
    fontSize: 15,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  editText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 8,
  },
  aboutCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
});

export default ProfileScreen;
