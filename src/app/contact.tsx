import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking, Alert, TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, Phone, Mail, MapPin, MessageCircle, Clock, Send, Globe } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from '../components/LuxuryButton';
import LuxuryInput from '../components/LuxuryInput';
import { useStore } from '../context/store';

export default function ContactScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { triggerProtectedAction } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [vision, setVision] = useState('');
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (params && params.service) {
      setVision(`I am interested in discussing: ${params.service}. `);
    }
  }, [params]);

  const handleOpenLink = (url: string) => {
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Unable to open connection link.');
      }
    });
  };

  const handleOpenMaps = () => {
    const query = 'Jahangir Ganj Market, Ambedkar Nagar, Uttar Pradesh 224147';
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    handleOpenLink(url);
  };

  const handleSubmit = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (!email.trim()) newErrors.email = 'Email address is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Alert.alert('Validation Error', 'Please complete all required fields.');
      return;
    }

    setErrors({});

    triggerProtectedAction(async () => {
      setSent(true);

      const { supabase } = require('../services/supabase');
      if (supabase) {
        try {
          const { error } = await supabase.from('inquiries').insert([{
            name,
            phone,
            email,
            occasion,
            preferred_date: preferredDate,
            vision,
            created_at: new Date().toISOString()
          }]);
          if (error) {
            console.warn('Supabase inquiries insert failed:', error.message);
          }
        } catch (e) {
          console.error('Supabase inquiries insert exception:', e);
        }
      }

      try {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        const localInquiriesStr = await AsyncStorage.getItem('sanjh_local_inquiries') || '[]';
        const localInquiries = JSON.parse(localInquiriesStr);
        localInquiries.unshift({
          id: `inq-${Date.now()}`,
          name,
          phone,
          email,
          occasion,
          preferredDate,
          vision,
          date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
        });
        await AsyncStorage.setItem('sanjh_local_inquiries', JSON.stringify(localInquiries));
      } catch (e) {
        console.error('Local inquiries save error:', e);
      }

      Alert.alert(
        'Journey Initiated',
        'Thank you. Your consultation inquiry has been registered. Our styling team will touch base with you shortly.',
        [{ text: 'Return to Home', onPress: () => router.push('/') }]
      );
    });
  };

  return (
    <View style={styles.safeArea}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12), height: 52 + insets.top }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={styles.headerCircleBtn}
        >
          <ChevronLeft size={20} color={COLORS.nearBlack} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>STUDIO CONSULTATION</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Intro */}
        <View style={styles.introContainer}>
          <Text style={styles.eyebrow}>A PRIVATE INVITATION</Text>
          <Text style={styles.introTitle}>A conversation before the celebration.</Text>
          <Text style={styles.introDesc}>
            We invite you into our private Ambedkar Nagar studio to discuss fabric selections, custom measurements, and intricate embroidery details over a warm cup of chai.
          </Text>
        </View>

        {/* Contact Coordinates */}
        <View style={styles.coordinatesContainer}>
          <Text style={styles.sectionEyebrow}>DIRECT CHANNELS</Text>
          
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleOpenLink('https://wa.me/919214517402')}
            style={[styles.coordCard, SHADOWS.darkSoft]}
          >
            <View style={styles.coordIconBox}>
              <MessageCircle size={20} color={COLORS.gold} />
            </View>
            <View>
              <Text style={styles.coordLabel}>WHATSAPP FITTING ROOM</Text>
              <Text style={styles.coordValue}>+91 92145 17402</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleOpenLink('tel:+919214517402')}
            style={[styles.coordCard, SHADOWS.darkSoft]}
          >
            <View style={styles.coordIconBox}>
              <Phone size={20} color={COLORS.gold} />
            </View>
            <View>
              <Text style={styles.coordLabel}>STUDIO CALL</Text>
              <Text style={styles.coordValue}>+91 92145 17402</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleOpenLink('mailto:sanjhboutique1@gmail.com')}
            style={[styles.coordCard, SHADOWS.darkSoft]}
          >
            <View style={styles.coordIconBox}>
              <Mail size={20} color={COLORS.gold} />
            </View>
            <View>
              <Text style={styles.coordLabel}>EMAIL THREAD</Text>
              <Text style={styles.coordValue}>sanjhboutique1@gmail.com</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Booking Form Card */}
        <View style={[styles.formCard, SHADOWS.darkSoft]}>
          <Text style={styles.formEyebrow}>BEGIN YOUR JOURNEY</Text>
          <Text style={styles.formTitle}>Share your celebration vision.</Text>
          <Text style={styles.formDesc}>
            Every Sanjh silhouette is built carefully around your natural posture and personal story. Tell us about your timing and dreams.
          </Text>

          <View style={styles.fieldsContainer}>
            <LuxuryInput
              label="Full Name *"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (text.trim() && errors.name) {
                  setErrors({ ...errors, name: '' });
                }
              }}
              placeholder="e.g. Ananya Sen"
              error={errors.name}
            />

            <LuxuryInput
              label="Phone Number *"
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                if (text.trim() && errors.phone) {
                  setErrors({ ...errors, phone: '' });
                }
              }}
              placeholder="e.g. +91 98765 43210"
              keyboardType="phone-pad"
              error={errors.phone}
            />

            <LuxuryInput
              label="Email Address *"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (text.trim() && errors.email) {
                  setErrors({ ...errors, email: '' });
                }
              }}
              placeholder="e.g. ananya@example.com"
              keyboardType="email-address"
              error={errors.email}
            />

            <LuxuryInput
              label="Tell us about the occasion"
              value={occasion}
              onChangeText={setOccasion}
              placeholder="e.g. Wedding Lehenga, Reception Gown"
            />

            <LuxuryInput
              label="Preferred Date (DD/MM/YYYY)"
              value={preferredDate}
              onChangeText={setPreferredDate}
              placeholder="e.g. 18/11/2026"
            />

            <View style={styles.textAreaContainer}>
              <Text style={styles.textAreaLabel}>DESIGN INSPIRATIONS & COLOR DREAMS</Text>
              <TextInput
                value={vision}
                onChangeText={setVision}
                placeholder="Share your thoughts on silhouettes, traditional motifs, fabric textures, or how you want to feel..."
                placeholderTextColor={COLORS.mutedBrown}
                multiline={true}
                numberOfLines={5}
                style={styles.textAreaInput}
              />
            </View>
          </View>

          <LuxuryButton
            title={sent ? "JOURNEY INITIATED" : "START YOUR BRIDAL JOURNEY"}
            variant="solid"
            onPress={handleSubmit}
            style={styles.submitBtn}
          />
        </View>

        {/* Location & Maps details */}
        <View style={styles.locationSection}>
          <View style={styles.infoRow}>
            <MapPin size={22} color={COLORS.gold} style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Our Private Atelier Room</Text>
              <Text style={styles.infoText}>
                Private fittings and fabric consultations are hosted in our Jahangir Ganj boutique room. Every appointment is booked individually to ensure you receive undivided family attention.
              </Text>
              <Text style={styles.addressBold}>
                Jahangir Ganj Market, Ambedkar Nagar, Uttar Pradesh 224147
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Clock size={20} color={COLORS.gold} style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Studio Opening Hours</Text>
              <Text style={styles.infoText}>
                Monday — Saturday: 9:00 AM to 9:00 PM{'\n'}
                Sundays by special appointment only (11:00 AM to 5:00 PM)
              </Text>
            </View>
          </View>

          {/* Native Map trigger */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleOpenMaps}
            style={[styles.mapMockCard, SHADOWS.darkSoft]}
          >
            <View style={styles.mapCircle}>
              <Globe size={24} color={COLORS.gold} />
            </View>
            <Text style={styles.mapTitle}>LAUNCH SYSTEM NAVIGATION</Text>
            <Text style={styles.mapDesc}>
              Tap to open our Jahangir Ganj boutique location directly in Apple Maps or Google Maps.
            </Text>
            <View style={styles.mapBadge}>
              <Text style={styles.mapBadgeText}>OPEN IN MAPS</Text>
            </View>
          </TouchableOpacity>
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
  header: {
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
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2,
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
  emptyHeaderBtn: {
    width: 32,
  },
  scrollContainer: {
    paddingBottom: SPACING.xxl,
  },
  introContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  eyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2.5,
    marginBottom: SPACING.xs,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: SPACING.sm,
  },
  introDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    paddingHorizontal: SPACING.sm,
  },
  coordinatesContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    marginBottom: SPACING.xxl,
  },
  sectionEyebrow: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 6,
  },
  coordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.18)',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  coordIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(197, 160, 89, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
  },
  coordLabel: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  coordValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    marginHorizontal: SPACING.lg,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
    marginBottom: SPACING.xxl,
  },
  formEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  formTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: 6,
  },
  formDesc: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.lg,
  },
  fieldsContainer: {
    gap: SPACING.xs,
    marginBottom: SPACING.xl,
  },
  textAreaContainer: {
    marginBottom: SPACING.md,
  },
  textAreaLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
    marginBottom: SPACING.xs,
  },
  textAreaInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: 12.5,
    color: COLORS.nearBlack,
    textAlignVertical: 'top',
    height: 100,
  },
  submitBtn: {
    width: '100%',
  },
  locationSection: {
    paddingHorizontal: SPACING.xl,
    gap: SPACING.xl,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  infoIcon: {
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 11.5,
    lineHeight: 17,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  addressBold: {
    fontSize: 11.5,
    fontWeight: '500',
    color: COLORS.nearBlack,
    marginTop: 6,
  },
  mapMockCard: {
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  mapCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    marginBottom: SPACING.md,
  },
  mapTitle: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  mapDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.sm,
  },
  mapBadge: {
    backgroundColor: COLORS.nearBlack,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
  },
  mapBadgeText: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 2,
  },
});
