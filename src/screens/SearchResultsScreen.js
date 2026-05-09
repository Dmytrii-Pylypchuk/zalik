import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ItemCard from '../components/ItemCard';
import { FEATURED_ITEMS } from '../constants/data';
import COLORS from '../constants/colors';

/**
 * Search results screen — receives `query` and `category` as route
 * parameters and filters the dataset accordingly.
 */
const SearchResultsScreen = ({ route, navigation }) => {
  const { query, category } = route.params;

  const results = useMemo(() => {
    const lower = query.toLowerCase();
    return FEATURED_ITEMS.filter((item) => {
      const matchesQuery =
        item.title.toLowerCase().includes(lower) ||
        item.description.toLowerCase().includes(lower);
      const matchesCategory =
        category === 'All' || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  const handlePress = (item) => {
    navigation.navigate('SearchResults', {
      query,
      category,
      lastViewed: item.id,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>
          Знайдено: {results.length}
        </Text>
        <View style={styles.summaryRow}>
          <Ionicons name="search-outline" size={14} color={COLORS.textSecondary} />
          <Text style={styles.summaryText}>"{query}"</Text>
        </View>
        <View style={styles.summaryRow}>
          <Ionicons name="pricetag-outline" size={14} color={COLORS.textSecondary} />
          <Text style={styles.summaryText}>{category}</Text>
        </View>
      </View>

      {results.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="sad-outline" size={48} color={COLORS.inactive} />
          <Text style={styles.emptyText}>
            На жаль, нічого не знайдено. Спробуйте інший запит.
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCard item={item} onPress={() => handlePress(item)} />
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  summary: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  summaryText: {
    marginLeft: 6,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  list: {
    paddingVertical: 12,
    paddingBottom: 80,
  },
  empty: {
    alignItems: 'center',
    marginTop: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default SearchResultsScreen;
