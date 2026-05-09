import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import COLORS from '../constants/colors';

/**
 * Favorites details — receives the selected item and total count as
 * route parameters. Demonstrates two-way parameter passing: when the
 * user removes the item, we navigate back with `removeId` so that the
 * Favorites list updates accordingly.
 */
const FavoritesDetailsScreen = ({ route, navigation }) => {
  const { item, totalCount } = route.params;

  const handleRemove = () => {
    Alert.alert(
      'Прибрати з обраного?',
      `Дійсно прибрати "${item.title}"?`,
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Прибрати',
          style: 'destructive',
          onPress: () => {
            navigation.navigate('Favorites', { removeId: item.id });
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.stat}>
          <Ionicons name="star" size={18} color={COLORS.accent} />
          <Text style={styles.statValue}>{item.rating.toFixed(1)}</Text>
          <Text style={styles.statLabel}>Рейтинг</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Ionicons name="heart" size={18} color={COLORS.secondary} />
          <Text style={styles.statValue}>{totalCount}</Text>
          <Text style={styles.statLabel}>В обраному</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Ionicons name="document-text-outline" size={18} color={COLORS.primary} />
          <Text style={styles.statValue}>#{item.id}</Text>
          <Text style={styles.statLabel}>ID</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
        <Ionicons name="trash-outline" size={18} color={COLORS.surface} />
        <Text style={styles.removeText}>Прибрати з обраного</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.secondaryText}>Повернутися</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  statsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  divider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  removeButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.danger,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  removeText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 8,
  },
  secondaryButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },
});

export default FavoritesDetailsScreen;
