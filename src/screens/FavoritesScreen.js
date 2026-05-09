import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ItemCard from '../components/ItemCard';
import { FEATURED_ITEMS } from '../constants/data';
import COLORS from '../constants/colors';

/**
 * Favorites screen — keeps a local list of favorite items. Each card
 * navigates to FavoritesDetails passing the chosen item along with a
 * callback name so the details screen can request removal.
 */
const FavoritesScreen = ({ navigation, route }) => {
  const initialFavorites = FEATURED_ITEMS.slice(0, 4);
  const [favorites, setFavorites] = useState(initialFavorites);

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  React.useEffect(() => {
    if (route.params?.removeId) {
      removeFavorite(route.params.removeId);
      navigation.setParams({ removeId: undefined });
    }
  }, [route.params?.removeId, removeFavorite, navigation]);

  const handlePress = (item) => {
    navigation.navigate('FavoritesDetails', {
      item,
      totalCount: favorites.length,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Обране</Text>
          <Text style={styles.subtitle}>
            Кількість збережених матеріалів: {favorites.length}
          </Text>
        </View>
        <Ionicons name="heart" size={28} color={COLORS.secondary} />
      </View>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-dislike-outline" size={48} color={COLORS.inactive} />
          <Text style={styles.emptyText}>
            Список обраного порожній. Додайте матеріали з інших розділів.
          </Text>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => setFavorites(initialFavorites)}
          >
            <Text style={styles.resetText}>Відновити демо-список</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCard
              item={item}
              onPress={() => handlePress(item)}
              rightIcon="heart"
            />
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
  header: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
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
  resetButton: {
    marginTop: 18,
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },
  resetText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 14,
  },
});

export default FavoritesScreen;
