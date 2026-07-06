import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity, Alert, TextInput, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Plus, Minus, Trash2, ArrowRight, ChevronLeft, CreditCard, CheckCircle2 } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { useStore, CartItem } from '../../context/store';
import LuxuryButton from '../../components/LuxuryButton';

export default function CartScreen() {
  const router = useRouter();
  const { cart, removeFromCart, updateCartQuantity, submitInquiry, user } = useStore();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [shippingAddress, setShippingAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'deposit'>('upi');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  useEffect(() => {
    if (user) {
      setShippingAddress(user.shippingAddress || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SANJH10') {
      setDiscount(0.1);
      setIsPromoApplied(true);
      Alert.alert('Promo Code Applied', '10% privilege discount has been deducted from your order value.');
    } else {
      Alert.alert('Invalid Code', 'The promo code entered is invalid or has expired.');
    }
  };

  const getSubtotalNum = () => {
    let sub = 0;
    cart.forEach(item => {
      const p = parseInt(item.product.price.replace(/[^\d]/g, ''), 10);
      if (!isNaN(p)) sub += p * item.quantity;
    });
    return sub;
  };

  const getDiscountNum = () => {
    return Math.floor(getSubtotalNum() * discount);
  };

  const getTotalNum = () => {
    return getSubtotalNum() - getDiscountNum();
  };

  const formatRupee = (val: number) => {
    return `₹ ${val.toLocaleString('en-IN')}`;
  };

  const handlePlaceOrder = async () => {
    if (!shippingAddress.trim()) {
      Alert.alert('Address Required', 'Please enter a valid shipping address for custom drapery deliveries.');
      return;
    }
    if (!phone.trim()) {
      Alert.alert('Phone Required', 'Please enter a contact number for shipping coordination.');
      return;
    }

    const success = await submitInquiry();
    if (success) {
      Alert.alert(
        'Order Placed Successfully',
        `Thank you for securing your design slot. Your order reference has been registered with payment preference: ${paymentMethod.toUpperCase()}.\n\nOur master designer will call you shortly.`,
        [
          { 
            text: 'View Profile', 
            onPress: () => {
              setStep('cart');
              router.push('/(tabs)/profile');
            }
          }
        ]
      );
    }
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      Alert.alert(
        'Authentication Required',
        'Please sign in or create an account to submit your checkout preferences.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In / Register', onPress: () => router.push('/(auth)/login') }
        ]
      );
      return;
    }
    setStep('checkout');
  };

  // Helper to parse price string to number for estimations
  const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => {
      // Remove symbols and parse
      const numericPrice = parseInt(item.product.price.replace(/[^\d]/g, ''), 10);
      if (!isNaN(numericPrice)) {
        total += numericPrice * item.quantity;
      }
    });
    return `₹ ${total.toLocaleString('en-IN')}`;
  };

  const handleQuantityChange = (productId: number, currentQty: number, change: number) => {
    updateCartQuantity(productId, currentQty + change);
  };

  const handleSubmitInquiry = async () => {
    if (!user) {
      Alert.alert(
        'Authentication Required',
        'Please sign in or create an account to submit your couture design inquiry.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In / Register', onPress: () => router.push('/(auth)/login') }
        ]
      );
      return;
    }

    const success = await submitInquiry();
    if (success) {
      router.push('/(tabs)/profile');
    }
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItemCard}>
      <Image source={item.product.img} style={styles.itemImage} />
      <View style={styles.itemInnerBorder} />
      
      <View style={styles.itemDetails}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemCategory}>{item.product.cat.toUpperCase()}</Text>
          <TouchableOpacity onPress={() => removeFromCart(item.product.id)}>
            <Trash2 size={15} color={COLORS.mutedBrown} />
          </TouchableOpacity>
        </View>
        
        <Text numberOfLines={2} style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemPrice}>{item.product.price}</Text>

        <View style={styles.quantityControls}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleQuantityChange(item.product.id, item.quantity, -1)}
            style={styles.quantityBtn}
          >
            <Minus size={12} color={COLORS.nearBlack} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleQuantityChange(item.product.id, item.quantity, 1)}
            style={styles.quantityBtn}
          >
            <Plus size={12} color={COLORS.nearBlack} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.safeArea}>
      {step === 'cart' ? (
        <>
          <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
            <Text style={styles.title}>YOUR INQUIRY BAG</Text>
            <Text style={styles.subtitle}>
              {cart.length === 1 ? '1 Silhouette Selected' : `${cart.length} Silhouettes Selected`}
            </Text>
          </View>

          {cart.length > 0 ? (
            <View style={styles.container}>
              <FlatList
                data={cart}
                keyExtractor={(item) => item.product.id.toString()}
                renderItem={renderCartItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
              />
              
              <View style={[styles.summaryContainer, SHADOWS.darkSoft]}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>ESTIMATED VALUE</Text>
                  <Text style={styles.summaryValue}>{calculateTotal()}</Text>
                </View>
                
                <Text style={styles.summaryNote}>
                  Atelier Sanjh constructs couture pieces slowly by hand. Submitting an inquiry reserves your slots and initiates a bespoke fitting consultation.
                </Text>

                <LuxuryButton
                  title="Proceed to Checkout"
                  variant="solid"
                  onPress={handleProceedToCheckout}
                  style={styles.submitBtn}
                />
              </View>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Your bag is currently empty. Explore our collection to add silhouettes for consultation.</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push('/products')}
                style={styles.browseBtn}
              >
                <Text style={styles.browseText}>BROWSE COUTURE</Text>
                <ArrowRight size={12} color={COLORS.gold} />
              </TouchableOpacity>
            </View>
          )}
        </>
      ) : (
        <ScrollView contentContainerStyle={styles.checkoutScroll} showsVerticalScrollIndicator={false}>
          {/* Checkout Header */}
          <View style={[styles.checkoutHeader, { paddingTop: Math.max(insets.top, 12) }]}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setStep('cart')}
              style={styles.backCircleBtn}
            >
              <ChevronLeft size={18} color={COLORS.nearBlack} />
            </TouchableOpacity>
            <Text style={styles.checkoutTitle}>SECURE CHECKOUT</Text>
            <View style={styles.emptyHeaderBtn} />
          </View>

          <View style={styles.checkoutFormCard}>
            {/* Shipping Address */}
            <Text style={styles.formSectionLabel}>SHIPPING ADDRESS</Text>
            <TextInput
              value={shippingAddress}
              onChangeText={setShippingAddress}
              placeholder="Enter full shipping coordinates for bespoke delivery..."
              placeholderTextColor={COLORS.mutedBrown}
              multiline
              numberOfLines={3}
              style={[styles.checkoutInput, styles.checkoutInputMultiline]}
            />

            {/* Phone Coordinate */}
            <Text style={styles.formSectionLabel}>CONTACT NUMBER</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 99999 88888"
              placeholderTextColor={COLORS.mutedBrown}
              keyboardType="phone-pad"
              style={styles.checkoutInput}
            />

            {/* Promo Code */}
            <Text style={styles.formSectionLabel}>PRIVILEGE CODE</Text>
            <View style={styles.promoContainer}>
              <TextInput
                value={promoCode}
                onChangeText={setPromoCode}
                placeholder="SANJH10 (10% off)"
                placeholderTextColor={COLORS.mutedBrown}
                autoCapitalize="none"
                style={styles.promoInput}
              />
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleApplyPromo}
                style={styles.promoBtn}
              >
                <Text style={styles.promoBtnText}>APPLY</Text>
              </TouchableOpacity>
            </View>

            {/* Payment Method Selector */}
            <Text style={styles.formSectionLabel}>PAYMENT PREFERENCE</Text>
            <View style={styles.paymentMethodRow}>
              {[
                { id: 'upi', label: 'UPI / NET BANKING' },
                { id: 'card', label: 'CREDIT CARD' },
                { id: 'deposit', label: '50% DEPOSIT' }
              ].map((m) => {
                const isSelected = paymentMethod === m.id;
                return (
                  <TouchableOpacity
                    key={m.id}
                    activeOpacity={0.8}
                    onPress={() => setPaymentMethod(m.id as any)}
                    style={[styles.paymentPill, isSelected && styles.paymentPillSelected]}
                  >
                    <Text style={[styles.paymentPillText, isSelected && styles.paymentPillTextSelected]}>
                      {m.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Price breakdown */}
            <View style={styles.breakdownContainer}>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Couture Subtotal</Text>
                <Text style={styles.breakdownValue}>{formatRupee(getSubtotalNum())}</Text>
              </View>
              {discount > 0 && (
                <View style={styles.breakdownRow}>
                  <Text style={[styles.breakdownLabel, { color: COLORS.gold }]}>Privilege Discount (10%)</Text>
                  <Text style={[styles.breakdownValue, { color: COLORS.gold }]}>- {formatRupee(getDiscountNum())}</Text>
                </View>
              )}
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Complementary Shipping</Text>
                <Text style={[styles.breakdownValue, { color: COLORS.gold }]}>FREE</Text>
              </View>
              <View style={styles.dividerLine} />
              <View style={styles.breakdownRow}>
                <Text style={styles.totalLabel}>Estimated Value</Text>
                <Text style={styles.totalValue}>{formatRupee(getTotalNum())}</Text>
              </View>
            </View>

            <LuxuryButton
              title="Place Couture Order"
              variant="solid"
              onPress={handlePlaceOrder}
              style={styles.placeOrderBtn}
            />
          </View>
        </ScrollView>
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
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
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
  container: {
    flex: 1,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  cartItemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    marginBottom: SPACING.md,
    height: 140,
    overflow: 'hidden',
    position: 'relative',
  },
  itemImage: {
    width: 100,
    height: '100%',
  },
  itemInnerBorder: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: 90,
    bottom: 5,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    pointerEvents: 'none',
  },
  itemDetails: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCategory: {
    fontSize: 7.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  itemName: {
    fontSize: 11.5,
    fontWeight: '500',
    color: COLORS.nearBlack,
    lineHeight: 15,
  },
  itemPrice: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  quantityBtn: {
    width: 24,
    height: 24,
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  quantityText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  summaryContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: LAYOUT.borderRadius.lg,
    borderTopRightRadius: LAYOUT.borderRadius.lg,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  summaryNote: {
    fontSize: 9.5,
    color: COLORS.mutedBrown,
    lineHeight: 14,
    marginBottom: SPACING.md,
    fontWeight: '300',
  },
  submitBtn: {
    width: '100%',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  emptyText: {
    fontSize: 12,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  browseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
  },
  browseText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  checkoutScroll: {
    paddingBottom: SPACING.xxl,
  },
  checkoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  checkoutTitle: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2,
  },
  backCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  emptyHeaderBtn: {
    width: 32,
  },
  checkoutFormCard: {
    padding: SPACING.lg,
  },
  formSectionLabel: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  checkoutInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
    fontSize: 12,
    color: COLORS.nearBlack,
    backgroundColor: COLORS.white,
  },
  checkoutInputMultiline: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  promoContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
    fontSize: 12,
    color: COLORS.nearBlack,
    backgroundColor: COLORS.white,
  },
  promoBtn: {
    backgroundColor: COLORS.nearBlack,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    borderRadius: LAYOUT.borderRadius.sm,
  },
  promoBtnText: {
    fontSize: 9.5,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 1.5,
  },
  paymentMethodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  paymentPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  paymentPillSelected: {
    backgroundColor: COLORS.nearBlack,
    borderColor: COLORS.nearBlack,
  },
  paymentPillText: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
  },
  paymentPillTextSelected: {
    color: COLORS.ivory,
  },
  breakdownContainer: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    borderRadius: LAYOUT.borderRadius.sm,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  breakdownLabel: {
    fontSize: 11,
    color: COLORS.mutedBrown,
  },
  breakdownValue: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.nearBlack,
  },
  dividerLine: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  totalValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  placeOrderBtn: {
    marginTop: SPACING.xl,
  },
});
