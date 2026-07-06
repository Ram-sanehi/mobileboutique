import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heart, Sparkles, ChevronLeft, ShoppingBag, Ruler } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { PRODUCTS, useStore } from '../../context/store';
import LuxuryButton from '../../components/LuxuryButton';
import LuxuryInput from '../../components/LuxuryInput';
import ProductReviews from '../../components/ProductReviews';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const insets = useSafeAreaInsets();

  const [chestSize, setChestSize] = useState('');
  const [waistSize, setWaistSize] = useState('');
  const [heightSize, setHeightSize] = useState('');
  const [measurementSubmitted, setMeasurementSubmitted] = useState(false);

  const productId = typeof id === 'string' ? parseInt(id, 10) : NaN;
  const product = PRODUCTS.find(p => p.id === productId);
  const isLiked = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <View style={[styles.safeArea, { paddingTop: Math.max(insets.top, 12) }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Couture silhouette not found.</Text>
          <LuxuryButton title="Go Back" variant="outline" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  const handleAddToBag = () => {
    addToCart(product, 1);
  };

  const handleSaveMeasurements = () => {
    if (!chestSize || !waistSize || !heightSize) {
      Alert.alert('Details Missing', 'Please fill in all fit measurements for the master draper.');
      return;
    }
    setMeasurementSubmitted(true);
    Alert.alert('Fitting Saved', 'Your measurement coordinates have been saved. They will be linked to your design inquiry.');
  };

  return (
    <View style={styles.safeArea}>
      {/* Custom Floating Header */}
      <View style={[styles.floatingHeader, { top: insets.top + 12 }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={styles.headerCircleBtn}
        >
          <ChevronLeft size={20} color={COLORS.nearBlack} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>COUTURE DETAIL</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => toggleWishlist(product)}
          style={styles.headerCircleBtn}
        >
          <Heart size={16} color={isLiked ? COLORS.gold : COLORS.mutedBrown} fill={isLiked ? COLORS.gold : 'transparent'} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Large Product Image */}
        <View style={styles.imageContainer}>
          <Image source={product.img} style={styles.mainImage} resizeMode="cover" />
          <View style={styles.imageInnerBorder} />
        </View>

        {/* Title Details */}
        <View style={styles.detailsBlock}>
          <Text style={styles.category}>{product.cat.toUpperCase()}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price}</Text>
          <View style={styles.divider} />
        </View>

        {/* Add to Bag Action */}
        <View style={styles.actionBlock}>
          <LuxuryButton
            title="Reserve Silhouette"
            variant="solid"
            onPress={handleAddToBag}
            style={styles.reserveBtn}
          />
        </View>

        {/* Craftsmanship Section */}
        {product.craftsmanship || product.details ? (
          <View style={styles.craftsmanshipCard}>
            <View style={styles.craftsmanshipHeader}>
              <Sparkles size={14} color={COLORS.gold} />
              <Text style={styles.craftsmanshipTitle}>GENEALOGY OF CRAFT</Text>
            </View>
            {product.craftsmanship ? (
              <Text style={styles.craftsmanshipHighlight}>{product.craftsmanship}</Text>
            ) : null}
            {product.details ? (
              <Text style={styles.craftsmanshipBody}>{product.details}</Text>
            ) : null}
          </View>
        ) : null}

        {/* Made to Measure Form */}
        <View style={styles.measurementSection}>
          <View style={styles.sectionTitleRow}>
            <Ruler size={15} color={COLORS.gold} />
            <Text style={styles.sectionTitle}>MADE-TO-MEASURE FITTING</Text>
          </View>
          
          <Text style={styles.measurementIntro}>
            Atelier Sanjh garments are tailored to your posture specifications. Provide your coordinates below or submit them during your designer consultation.
          </Text>

          {measurementSubmitted ? (
            <View style={styles.submittedBox}>
              <Text style={styles.submittedTitle}>FIT COORDINATES LINKED</Text>
              <Text style={styles.submittedText}>Chest: {chestSize}"  •  Waist: {waistSize}"  •  Height: {heightSize}"</Text>
              <TouchableOpacity onPress={() => setMeasurementSubmitted(false)}>
                <Text style={styles.editMeasurementsBtn}>UPDATE MEASUREMENTS</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.formContainer}>
              <View style={styles.inputsRow}>
                <LuxuryInput
                  label="Chest (in)"
                  value={chestSize}
                  onChangeText={setChestSize}
                  placeholder="36"
                  keyboardType="numeric"
                  style={styles.flexInput}
                />
                <View style={styles.spacer} />
                <LuxuryInput
                  label="Waist (in)"
                  value={waistSize}
                  onChangeText={setWaistSize}
                  placeholder="30"
                  keyboardType="numeric"
                  style={styles.flexInput}
                />
                <View style={styles.spacer} />
                <LuxuryInput
                  label="Height (in)"
                  value={heightSize}
                  onChangeText={setHeightSize}
                  placeholder="65"
                  keyboardType="numeric"
                  style={styles.flexInput}
                />
              </View>
              <LuxuryButton
                title="Link Fit Coordinates"
                variant="outline"
                onPress={handleSaveMeasurements}
                style={styles.saveFittingBtn}
              />
            </View>
          )}
        </View>

        {/* Product Reviews Integration */}
        <ProductReviews productId={product.id} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  floatingHeader: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2.5,
  },
  headerCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  imageContainer: {
    height: 420,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.champagne,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  imageInnerBorder: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.35)',
    pointerEvents: 'none',
  },
  detailsBlock: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
  },
  category: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    lineHeight: 24,
    marginBottom: SPACING.sm,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  divider: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginTop: SPACING.md,
  },
  actionBlock: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  reserveBtn: {
    width: '100%',
  },
  craftsmanshipCard: {
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    marginHorizontal: SPACING.xl,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
  },
  craftsmanshipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  craftsmanshipTitle: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  craftsmanshipHighlight: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.nearBlack,
    fontWeight: '600',
    marginBottom: 6,
  },
  craftsmanshipBody: {
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.mutedBrown,
    fontWeight: '400',
  },
  measurementSection: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  measurementIntro: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    marginBottom: SPACING.md,
  },
  formContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
  },
  inputsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flexInput: {
    flex: 1,
    marginBottom: SPACING.sm,
  },
  spacer: {
    width: SPACING.md,
  },
  saveFittingBtn: {
    height: 40,
    marginTop: SPACING.xs,
  },
  submittedBox: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  submittedTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  submittedText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 8,
  },
  editMeasurementsBtn: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
    textDecorationLine: 'underline',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    fontSize: 14,
    color: COLORS.mutedBrown,
    marginBottom: SPACING.md,
  },
});
