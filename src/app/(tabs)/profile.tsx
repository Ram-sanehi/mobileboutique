import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LogOut, User, FileText, Settings, Sparkles, Ruler } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { useStore, UserOrder } from '../../context/store';
import LuxuryInput from '../../components/LuxuryInput';
import LuxuryButton from '../../components/LuxuryButton';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, orders, signOut, updateProfile } = useStore();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [bust, setBust] = useState(user?.bust || '');
  const [waist, setWaist] = useState(user?.waist || '');
  const [hips, setHips] = useState(user?.hips || '');
  const [height, setHeight] = useState(user?.height || '');
  const [customNotes, setCustomNotes] = useState(user?.customNotes || '');
  const [shippingAddress, setShippingAddress] = useState(user?.shippingAddress || '');
  const [isEditingMeasurements, setIsEditingMeasurements] = useState(false);
  const [savingMeasurements, setSavingMeasurements] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setBust(user.bust || '');
      setWaist(user.waist || '');
      setHips(user.hips || '');
      setHeight(user.height || '');
      setCustomNotes(user.customNotes || '');
      setShippingAddress(user.shippingAddress || '');
    }
  }, [user]);

  const handleSaveMeasurements = async () => {
    setSavingMeasurements(true);
    const success = await updateProfile({
      bust,
      waist,
      hips,
      height,
      customNotes,
      shippingAddress,
    });
    setSavingMeasurements(false);
    if (success) {
      setIsEditingMeasurements(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to log out of the Atelier?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.push('/');
          }
        }
      ]
    );
  };

  const handleSaveChanges = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Client name is required.');
      return;
    }
    setSaving(true);
    const success = await updateProfile({ name, phone });
    setSaving(false);
    if (success) {
      setIsEditing(false);
    }
  };

  const renderOrderCard = (order: UserOrder) => (
    <View key={order.id} style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>{order.id}</Text>
          <Text style={styles.orderDate}>{order.date}</Text>
        </View>
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{order.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.orderItems}>
        {order.items.map((item) => (
          <View key={item.id} style={styles.orderItemRow}>
            <Image source={item.img} style={styles.itemThumb} />
            <View style={styles.itemThumbBorder} />
            <View style={styles.itemInfo}>
              <Text numberOfLines={1} style={styles.itemName}>{item.productName}</Text>
              <Text style={styles.itemMeta}>Qty: {item.quantity}  •  {item.price}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  if (!user) {
    return (
      <View style={[styles.safeArea, { paddingTop: Math.max(insets.top, 12) }]}>
        <View style={styles.unauthContainer}>
          <View style={[styles.iconContainer, SHADOWS.goldSoft]}>
            <User size={32} color={COLORS.gold} />
          </View>
          <Text style={styles.unauthTitle}>CLIENT ATELIER</Text>
          <Text style={styles.unauthDesc}>
            Log in to manage your measurements, view the progress of your bridal fitting slots, and check details of your couture design inquiries.
          </Text>
          <LuxuryButton
            title="Sign In / Register"
            variant="solid"
            onPress={() => router.push('/(auth)/login')}
            style={styles.signInBtn}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.safeArea}>
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <View>
          <Text style={styles.headerTitle}>CLIENT ATELIER</Text>
          <Text style={styles.headerSubtitle}>Welcome back, {user.name}</Text>
        </View>
        <TouchableOpacity onPress={handleSignOut} style={styles.logoutBtn}>
          <LogOut size={16} color={COLORS.mutedBrown} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* Profile Card / Setup */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionTitleGroup}>
              <Settings size={15} color={COLORS.gold} />
              <Text style={styles.sectionTitle}>PROFILE DETAILS</Text>
            </View>
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
              <Text style={styles.editBtnText}>{isEditing ? 'CANCEL' : 'EDIT'}</Text>
            </TouchableOpacity>
          </View>

          {isEditing ? (
            <View style={styles.editForm}>
              <LuxuryInput
                label="Full Name"
                value={name}
                onChangeText={setName}
                placeholder="Client Name"
              />
              <LuxuryInput
                label="Phone Coordinate"
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone Number"
                keyboardType="phone-pad"
              />
              <LuxuryButton
                title="Save Changes"
                variant="gold"
                loading={saving}
                onPress={handleSaveChanges}
                style={styles.saveBtn}
              />
            </View>
          ) : (
            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>FULL NAME</Text>
                <Text style={styles.detailValue}>{user.name}</Text>
              </View>
              {user.email ? (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>EMAIL COORDINATE</Text>
                  <Text style={styles.detailValue}>{user.email}</Text>
                </View>
              ) : null}
              {user.phone ? (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>PHONE COORDINATE</Text>
                  <Text style={styles.detailValue}>{user.phone}</Text>
                </View>
              ) : null}
            </View>
          )}
        </View>

        {/* Bespoke Measurement Vault */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.sectionTitleGroup}>
              <Ruler size={15} color={COLORS.gold} />
              <Text style={styles.sectionTitle}>BESPOKE MEASUREMENTS</Text>
            </View>
            <TouchableOpacity onPress={() => setIsEditingMeasurements(!isEditingMeasurements)}>
              <Text style={styles.editBtnText}>{isEditingMeasurements ? 'CANCEL' : 'EDIT'}</Text>
            </TouchableOpacity>
          </View>

          {isEditingMeasurements ? (
            <View style={styles.editForm}>
              <View style={styles.measurementsGrid}>
                <View style={styles.measurementColumn}>
                  <LuxuryInput
                    label="Bust (inches)"
                    value={bust}
                    onChangeText={setBust}
                    placeholder="E.g., 34"
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.measurementColumn}>
                  <LuxuryInput
                    label="Waist (inches)"
                    value={waist}
                    onChangeText={setWaist}
                    placeholder="E.g., 28"
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.measurementsGrid}>
                <View style={styles.measurementColumn}>
                  <LuxuryInput
                    label="Hips (inches)"
                    value={hips}
                    onChangeText={setHips}
                    placeholder="E.g., 38"
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.measurementColumn}>
                  <LuxuryInput
                    label="Height (inches/cm)"
                    value={height}
                    onChangeText={setHeight}
                    placeholder={"E.g., 5'5\" or 165"}
                  />
                </View>
              </View>

              <LuxuryInput
                label="Custom Fit Notes"
                value={customNotes}
                onChangeText={setCustomNotes}
                placeholder="E.g., prefer slightly looser armholes, dupatta length 2.5m"
                multiline
                numberOfLines={3}
              />

              <LuxuryInput
                label="Shipping Address"
                value={shippingAddress}
                onChangeText={setShippingAddress}
                placeholder="E.g., Flat 402, Block C, Royal Palms, Ambedkar Nagar"
                multiline
                numberOfLines={3}
              />

              <LuxuryButton
                title="Save Tailoring Details"
                variant="gold"
                loading={savingMeasurements}
                onPress={handleSaveMeasurements}
                style={styles.saveBtn}
              />
            </View>
          ) : (
            <View style={[styles.detailsCard, styles.goldAccentBorder]}>
              <View style={styles.measurementsGridDisplay}>
                <View style={styles.measureItem}>
                  <Text style={styles.measureLabel}>BUST</Text>
                  <Text style={styles.measureValue}>{user.bust ? `${user.bust}"` : '—'}</Text>
                </View>
                <View style={styles.measureItem}>
                  <Text style={styles.measureLabel}>WAIST</Text>
                  <Text style={styles.measureValue}>{user.waist ? `${user.waist}"` : '—'}</Text>
                </View>
                <View style={styles.measureItem}>
                  <Text style={styles.measureLabel}>HIPS</Text>
                  <Text style={styles.measureValue}>{user.hips ? `${user.hips}"` : '—'}</Text>
                </View>
                <View style={styles.measureItem}>
                  <Text style={styles.measureLabel}>HEIGHT</Text>
                  <Text style={styles.measureValue}>{user.height || '—'}</Text>
                </View>
              </View>

              <View style={styles.dividerLine} />

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>CUSTOM FIT NOTES</Text>
                <Text style={styles.detailTextValue}>
                  {user.customNotes || 'No special fitting directives recorded yet.'}
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>SHIPPING ADDRESS & COORDINATES</Text>
                <Text style={styles.detailTextValue}>
                  {user.shippingAddress || 'No coordinate recorded yet.'}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* The Atelier Experience Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleGroup}>
            <Sparkles size={15} color={COLORS.gold} />
            <Text style={styles.sectionTitle}>THE ATELIER EXPERIENCE</Text>
          </View>
          
          <View style={styles.detailsCard}>
            {[
              { label: "Bespoke Services", route: "/services" },
              { label: "Heritage & Philosophy", route: "/about" },
              { label: "Inspiration Gallery", route: "/designs" },
              { label: "Studio Journal", route: "/blog" },
              { label: "Book Studio Consultation", route: "/contact" }
            ].map((menu, idx) => (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.7}
                onPress={() => router.push(menu.route as any)}
                style={[
                  styles.menuItemRow,
                  idx !== 4 && { borderBottomWidth: 0.5, borderBottomColor: COLORS.border }
                ]}
              >
                <Text style={styles.menuItemLabel}>{menu.label.toUpperCase()}</Text>
                <Text style={styles.menuItemArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Orders Inquiries */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleGroup}>
            <FileText size={15} color={COLORS.gold} />
            <Text style={styles.sectionTitle}>DESIGN INQUIRIES</Text>
          </View>
          
          {orders.length > 0 ? (
            <View style={styles.ordersList}>
              {orders.map(renderOrderCard)}
            </View>
          ) : (
            <View style={styles.emptyOrdersCard}>
              <Sparkles size={16} color={COLORS.gold} style={styles.emptyIcon} />
              <Text style={styles.emptyOrdersText}>
                No couture design inquiries submitted yet. Browse our Collections to reserve your garments.
              </Text>
              <LuxuryButton
                title="Browse Collections"
                variant="outline"
                onPress={() => router.push('/products')}
                style={styles.browseBtn}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  unauthContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  unauthTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 3,
    marginBottom: SPACING.sm,
  },
  unauthDesc: {
    fontSize: 11.5,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.xl,
    fontWeight: '300',
  },
  signInBtn: {
    width: '100%',
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.ivory,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2.5,
  },
  headerSubtitle: {
    fontSize: 9.5,
    color: COLORS.mutedBrown,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  logoutBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.champagne,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  scrollContainer: {
    paddingBottom: SPACING.xxl,
  },
  sectionContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  editBtnText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
  },
  detailRow: {
    marginBottom: SPACING.sm,
  },
  detailLabel: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.nearBlack,
  },
  editForm: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
  },
  saveBtn: {
    marginTop: SPACING.xs,
  },
  ordersList: {
    gap: SPACING.md,
  },
  orderCard: {
    backgroundColor: COLORS.white,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
    overflow: 'hidden',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  orderId: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 0.5,
  },
  orderDate: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    marginTop: 2,
  },
  statusPill: {
    backgroundColor: COLORS.champagne,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: LAYOUT.borderRadius.sm - 2,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.4)',
  },
  statusText: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 0.5,
  },
  orderItems: {
    gap: SPACING.sm,
  },
  orderItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  itemThumb: {
    width: 44,
    height: 56,
    borderRadius: 2,
  },
  itemThumbBorder: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 40,
    height: 52,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
  },
  itemInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  itemName: {
    fontSize: 11.5,
    fontWeight: '500',
    color: COLORS.nearBlack,
  },
  itemMeta: {
    fontSize: 10,
    color: COLORS.mutedBrown,
    marginTop: 2,
  },
  emptyOrdersCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyIcon: {
    marginBottom: SPACING.sm,
  },
  emptyOrdersText: {
    fontSize: 11,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: SPACING.md,
    fontWeight: '300',
  },
  browseBtn: {
    width: '100%',
  },
  menuItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  menuItemLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  menuItemArrow: {
    fontSize: 12,
    color: COLORS.gold,
    fontWeight: '700',
  },
  measurementsGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xs,
  },
  measurementColumn: {
    flex: 1,
  },
  measurementsGridDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  measureItem: {
    alignItems: 'center',
    flex: 1,
  },
  measureLabel: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
    marginBottom: 4,
  },
  measureValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  goldAccentBorder: {
    borderColor: 'rgba(197, 160, 89, 0.3)',
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
  },
  dividerLine: {
    height: 0.5,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  detailTextValue: {
    fontSize: 11.5,
    color: COLORS.nearBlack,
    lineHeight: 16,
    marginTop: 2,
  },
});
