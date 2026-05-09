import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import ItemCard from '../components/ItemCard';
import { FEATURED_ITEMS } from '../constants/data';
import COLORS from '../constants/colors';

/**
 * Home screen — displays a list of featured items. Selecting any item
 * navigates to HomeDetails with the selected item passed as a route
 * parameter (demonstrating cross-screen parameter passing).
 */
const HomeScreen = ({ navigation }) => {
  const handlePress = (item) => {
    navigation.navigate('HomeDetails', {
      item,
      source: 'HomeScreen',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.greeting}>Вітаємо!</Text>
        <Text style={styles.subtitle}>
          Перегляньте найкращі матеріали та натисніть на картку,
          щоб дізнатися більше.
        </Text>
      </View>
      <FlatList
        data={FEATURED_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemCard item={item} onPress={() => handlePress(item)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 80,
  },
});

export default HomeScreen;
