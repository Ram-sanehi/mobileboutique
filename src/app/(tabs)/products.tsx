import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, FlatList, Animated, ActivityIndicator } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, X } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { PRODUCTS } from '../../context/store';
import ProductCard from '../../components/ProductCard';

const CATEGORIES = ["ALL", "BRIDAL", "RECEPTION", "BLOUSES", "FESTIVE", "INDO-WESTERN", "TRADITIONAL"];

const SkeletonCard = () => {
  const animatedValue = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.skeletonCard, { opacity: animatedValue }]} />
  );
};

export default function ProductsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"default" | "low" | "high">("default");
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, sortBy, searchQuery]);

  const parsePrice = (priceStr: string) => {
    const cleaned = priceStr.replace(/[^\d]/g, '');
    return parseInt(cleaned) || 0;
  };

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === "ALL" || product.cat.toUpperCase() === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.cat.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "low") {
      return parsePrice(a.price) - parsePrice(b.price);
    }
    if (sortBy === "high") {
      return parsePrice(b.price) - parsePrice(a.price);
    }
    return 0;
  });

  const handleLoadMore = () => {
    if (loadingMore || visibleCount >= sortedProducts.length) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + 4, sortedProducts.length));
      setLoadingMore(false);
    }, 600);
  };

  const renderCategoryItem = (category: string) => {
    const isSelected = selectedCategory === category;
    return (
      <TouchableOpacity
        key={category}
        activeOpacity={0.8}
        onPress={() => setSelectedCategory(category)}
        style={[
          styles.categoryPill,
          isSelected && styles.categoryPillSelected
        ]}
      >
        <Text style={[
          styles.categoryPillText,
          isSelected && styles.categoryPillTextSelected
        ]}>
          {category}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.safeArea}>
      {/* Title Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <Text style={styles.title}>COUTURE COLLECTIONS</Text>
        <Text style={styles.subtitle}>Curated Handloom & Custom Fittings</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInner}>
          <Search size={16} color={COLORS.mutedBrown} style={styles.searchIcon} />
          <TextInput
            placeholder="Search silhouettes or craftsmanship..."
            placeholderTextColor={COLORS.mutedBrown}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")} style={styles.clearSearch}>
              <X size={14} color={COLORS.mutedBrown} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Categories Horizontal Scroll */}
      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        >
          {CATEGORIES.map(renderCategoryItem)}
        </ScrollView>
      </View>

      {/* Sorting dropdown pills */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>SORT BY:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortList}>
          {[
            { id: "default", label: "FEATURED" },
            { id: "low", label: "PRICE: LOW TO HIGH" },
            { id: "high", label: "PRICE: HIGH TO LOW" },
          ].map((s) => {
            const isSelected = sortBy === s.id;
            return (
              <TouchableOpacity
                key={s.id}
                activeOpacity={0.8}
                onPress={() => setSortBy(s.id as any)}
                style={[styles.sortPill, isSelected && styles.sortPillSelected]}
              >
                <Text style={[styles.sortPillText, isSelected && styles.sortPillTextSelected]}>
                  {s.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Product Grid */}
      {loading ? (
        <FlatList
          data={[1, 2, 3, 4, 5, 6]}
          numColumns={2}
          keyExtractor={(item) => item.toString()}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          renderItem={() => <SkeletonCard />}
        />
      ) : sortedProducts.length > 0 ? (
        <FlatList
          data={sortedProducts.slice(0, visibleCount)}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2}
          renderItem={({ item }) => <ProductCard product={item} />}
          ListFooterComponent={loadingMore ? (
            <ActivityIndicator color={COLORS.gold} style={{ marginVertical: SPACING.md }} />
          ) : null}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No silhouettes found matching your criteria.</Text>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setSelectedCategory("ALL");
              setSearchQuery("");
              setSortBy("default");
            }}
          >
            <Text style={styles.resetButtonText}>RESET FILTERS</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xs,
    backgroundColor: COLORS.ivory,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.ivory,
  },
  searchInner: {
    height: 40,
    backgroundColor: COLORS.champagne,
    borderRadius: LAYOUT.borderRadius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: COLORS.nearBlack,
    padding: 0,
  },
  clearSearch: {
    padding: SPACING.xs,
  },
  categoriesContainer: {
    backgroundColor: COLORS.ivory,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  categoriesList: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xs,
  },
  categoryPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  categoryPillSelected: {
    backgroundColor: COLORS.nearBlack,
    borderColor: COLORS.nearBlack,
  },
  categoryPillText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
  },
  categoryPillTextSelected: {
    color: COLORS.ivory,
  },
  gridContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emptyText: {
    fontSize: 12,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 18,
  },
  resetButton: {
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
  },
  resetButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 2,
  },
  skeletonCard: {
    width: '47%',
    height: 250,
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    marginBottom: SPACING.md,
  },
  sortContainer: {
    backgroundColor: COLORS.ivory,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  sortLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1,
    marginRight: SPACING.sm,
  },
  sortList: {
    gap: SPACING.xs,
  },
  sortPill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
  },
  sortPillSelected: {
    backgroundColor: COLORS.nearBlack,
    borderColor: COLORS.nearBlack,
  },
  sortPillText: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
  },
  sortPillTextSelected: {
    color: COLORS.ivory,
  },
});
