import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import {
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { Colors, FontSizes, Spacing } from '../../src/constants/Colors';
import { AppDispatch, RootState } from '../../src/store';
import { fetchCategories, fetchProducts } from '../../src/store/slices/productSlice';

export default function CategoriesScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, products, loading } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleCategoryPress = (category: string) => {
    dispatch(fetchProducts({ filters: { category } }));
  };

  const renderCategoryItem = ({ item: category }: { item: string }) => (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => handleCategoryPress(category)}
    >
      <View style={styles.categoryContent}>
        <Ionicons
          name="shirt-outline"
          size={24}
          color={Colors.light.primary}
        />
        <Text style={styles.categoryName}>{category}</Text>
        <Text style={styles.categoryCount}>
          {products.filter(p => p.category === category).length} items
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={Colors.light.icon}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Categories</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text>Loading categories...</Text>
          </View>
        ) : (
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item}
            scrollEnabled={false}
            contentContainerStyle={styles.categoriesList}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontFamily: 'Poppins-Bold',
    color: Colors.light.text,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  categoriesList: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.light.card,
    padding: Spacing.md,
    marginVertical: Spacing.xs,
    borderRadius: 12,
    shadowColor: Colors.light.text,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryName: {
    fontSize: FontSizes.md,
    fontFamily: 'Poppins-Regular',
    color: Colors.light.text,
    marginLeft: Spacing.md,
    flex: 1,
  },
  categoryCount: {
    fontSize: FontSizes.xs,
    fontFamily: 'Poppins-Regular',
    color: Colors.light.icon,
    marginRight: Spacing.sm,
  },
});