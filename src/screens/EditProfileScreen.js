import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import COLORS from '../constants/colors';

/**
 * Edit profile screen — receives the existing user object via route
 * parameters, lets the user modify the fields, then sends the updated
 * user back to ProfileScreen using `navigate` with `updatedUser`.
 */
const EditProfileScreen = ({ route, navigation }) => {
  const { user } = route.params;
  const [form, setForm] = useState(user);

  const updateField = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) {
      Alert.alert('Помилка', "Поля Ім'я та Email є обов'язковими.");
      return;
    }
    navigation.navigate('Profile', { updatedUser: form });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.helper}>
          Внесіть зміни та натисніть «Зберегти». Дані буде передано назад
          на екран профілю через параметри навігації.
        </Text>

        <Field
          label="Ім'я"
          value={form.name}
          onChangeText={(t) => updateField('name', t)}
        />
        <Field
          label="Email"
          value={form.email}
          onChangeText={(t) => updateField('email', t)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field
          label="Роль"
          value={form.role}
          onChangeText={(t) => updateField('role', t)}
        />
        <Field
          label="Курс"
          value={form.course}
          onChangeText={(t) => updateField('course', t)}
        />
        <Field
          label="Спеціальність"
          value={form.speciality}
          onChangeText={(t) => updateField('speciality', t)}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark" size={18} color={COLORS.surface} />
          <Text style={styles.saveText}>Зберегти</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Скасувати</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const Field = ({ label, ...props }) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput
      style={styles.fieldInput}
      placeholderTextColor={COLORS.inactive}
      {...props}
    />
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
  helper: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 14,
    lineHeight: 18,
  },
  field: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  fieldInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.success,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  saveText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 8,
  },
  cancelButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },
});

export default EditProfileScreen;
