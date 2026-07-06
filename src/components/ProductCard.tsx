import React from 'react';
import { StyleSheet, Text, View, Image, Pressable, ViewStyle, StyleProp } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import { useStore, Product } from '../context/store';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ProductCardProps {
  product: Product;
  style?: StyleProp<ViewStyle>;
}

export default function ProductCard({ product, style }: ProductCardProps) {
  const router = useRouter();
  const { toggleWishlist, isInWishlist } = useStore();
  const isLiked = isInWishlist(product.id);

  // Reanimated shared values
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  const heartScale = useSharedValue(1);

  const handlePress = () => {
    router.push({
      pathname: '/products/[id]',
      params: { id: product.id }
    });
  };

  const handlePressIn = () => {
    scale.value = withTiming(1.06, { duration: 350 });
    translateY.value = withTiming(-6, { duration: 350 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 300 });
    translateY.value = withTiming(0, { duration: 300 });
  };

  const handleWishlistPress = () => {
    toggleWishlist(product);
    heartScale.value = 1.35;
    heartScale.value = withSpring(1, { damping: 10, stiffness: 120 });
  };

  // Animated styles
  const cardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const imageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const heartAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: heartScale.value }],
    };
  });

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        style,
        cardAnimatedStyle,
      ]}
    >
      <View style={styles.imageContainer}>
        <Animated.Image
          source={product.img}
          style={[styles.image, imageAnimatedStyle]}
          resizeMode="cover"
        />
        {/* Double border details on the card */}
        <View style={styles.imageInnerBorder} />
        
        {/* Wishlist toggle */}
        <Pressable
          onPress={handleWishlistPress}
          style={styles.wishlistButton}
        >
          <Animated.View style={heartAnimatedStyle}>
            <Heart
              size={15}
              color={isLiked ? COLORS.gold : COLORS.mutedBrown}
              fill={isLiked ? COLORS.gold : 'transparent'}
            />
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.category}>{product.cat.toUpperCase()}</Text>
        <Text numberOfLines={1} style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.22)', // soft gold
    width: '47%',
    marginBottom: SPACING.md,
    overflow: 'hidden',
    shadowColor: COLORS.nearBlack,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  imageContainer: {
    height: 180,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.champagne,
    overflow: 'hidden',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  imageInnerBorder: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: 5,
    bottom: 5,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    pointerEvents: 'none',
  },
  wishlistButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(250, 249, 246, 0.92)', // Ivory transparent
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
  },
  detailsContainer: {
    padding: SPACING.sm,
  },
  category: {
    fontSize: 7.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  name: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.nearBlack,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  price: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
});
