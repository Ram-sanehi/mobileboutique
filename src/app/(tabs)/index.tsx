import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, ScrollView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowRight, Sparkles, Heart, Scissors, BookOpen, Camera, ShieldCheck } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { PRODUCTS, useStore } from '../../context/store';
import LuxuryButton from '../../components/LuxuryButton';
import ProductCard from '../../components/ProductCard';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PROCESS_STEPS = [
  { num: '01', title: 'Consultation', desc: 'Discussing silhouettes, colors, and styling preferences.' },
  { num: '02', title: 'Fitting Session', desc: 'We construct a mock-up shell tailored to your posture.' },
  { num: '03', title: 'Artisanal Crafting', desc: 'Craftsmen sew zari, beads, and thread over hundreds of hours.' },
  { num: '04', title: 'Stitching & Trial', desc: 'Trial sessions are held to refine the final drape parameters.' },
];

const TESTIMONIALS = [
  {
    quote: "Ram and his mother sat down with me over tea, heard my stories, and didn't push any standard catalogues. The lehenga fit like a second skin, it felt like family.",
    name: "Aanya Mehra",
    meta: "Bride",
  },
  {
    quote: "Ram's mother spent hours guiding me on how the handloom silk would fall. She has this warm, maternal confidence. Perfect drape.",
    name: "Riya Kapoor",
    meta: "Lucknow",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { toggleWishlist, isInWishlist } = useStore();
  const insets = useSafeAreaInsets();

  const featuredProducts = PRODUCTS.slice(0, 3);

  // Animated Scroll Offset for Parallax and reveals
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // Floating Ambient Blurs Shared Values
  const blob1X = useSharedValue(0);
  const blob1Y = useSharedValue(0);
  const blob2X = useSharedValue(0);
  const blob2Y = useSharedValue(0);

  useEffect(() => {
    // Drifting animation loop for ambient blobs
    blob1X.value = withRepeat(
      withTiming(40, { duration: 18000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    blob1Y.value = withRepeat(
      withTiming(30, { duration: 22000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    blob2X.value = withRepeat(
      withTiming(-30, { duration: 20000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    blob2Y.value = withRepeat(
      withTiming(40, { duration: 16000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  // Reanimated Scroll Styles
  const heroImageStyle = useAnimatedStyle(() => {
    const scale = interpolate(scrollY.value, [0, 400], [1, 1.18], 'clamp');
    const translateY = interpolate(scrollY.value, [0, 400], [0, 75], 'clamp');
    return {
      transform: [{ scale }, { translateY }],
    };
  });

  const heroContentStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 250], [1, 0], 'clamp');
    const translateY = interpolate(scrollY.value, [0, 250], [0, -35], 'clamp');
    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const floatingPhilosophyStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [0, 400], [0, -25], 'clamp');
    return {
      transform: [{ translateY }],
    };
  });

  // Ambient Blobs Animated Styles
  const blob1Style = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: blob1X.value }, { translateY: blob1Y.value }],
    };
  });

  const blob2Style = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: blob2X.value }, { translateY: blob2Y.value }],
    };
  });

  return (
    <View style={styles.container}>
      {/* Absolute Ambient Background Layer */}
      <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
        <Animated.View
          style={[
            styles.ambientBlob,
            { top: 150, right: -40, backgroundColor: 'rgba(197, 160, 89, 0.16)' },
            blob1Style,
          ]}
        />
        <Animated.View
          style={[
            styles.ambientBlob,
            { bottom: 250, left: -60, backgroundColor: 'rgba(230, 180, 180, 0.12)' },
            blob2Style,
          ]}
        />
      </View>

      {/* Floating Header */}
      <BlurView intensity={25} tint="light" style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <Text style={styles.brandTitle}>ATELIER SANJH</Text>
        <Text style={styles.brandSubtitle}>C O U T U R E</Text>
      </BlurView>

      {/* Main Animated Scroll Container */}
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. CINEMATIC HERO */}
        <View style={styles.heroSection}>
          <Animated.Image
            source={require('../../../assets/images/hero-bride.jpg')}
            style={[styles.heroImage, heroImageStyle]}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay} />
          <View style={styles.heroInnerBorder} />

          <Animated.View style={[styles.heroContent, heroContentStyle]}>
            <Text style={styles.heroEyebrow}>THE BRIDAL ATELIER</Text>
            <Text style={styles.heroTitle}>Intentionally Crafted{'\n'}Heirlooms</Text>
            <Text style={styles.heroDescription}>
              Generational hand-embroidery and pit-loom weaving, customized for your moments.
            </Text>
            <LuxuryButton
              title="Explore Collections"
              variant="outline"
              style={styles.heroButton}
              textStyle={{ color: COLORS.white }}
              onPress={() => router.push('/products')}
            />
          </Animated.View>
        </View>

        {/* 2. FLOATING BRAND PHILOSOPHY */}
        <Animated.View style={[styles.philosophyContainer, floatingPhilosophyStyle]}>
          <BlurView intensity={75} tint="light" style={styles.philosophyGlass}>
            <Sparkles size={16} color={COLORS.gold} style={styles.philosophyIcon} />
            <Text style={styles.philosophyEyebrow}>OUR PHILOSOPHY</Text>
            <Text style={styles.philosophyTitle}>The Art of Unhurried Luxury</Text>
            <Text style={styles.philosophyText}>
              Every piece at Atelier Sanjh is created slowly, carrying generation-old secrets of Indian needlework. We work hand-in-hand with regional weavers and zardosi artisans to stitch garments that double as personal histories.
            </Text>
            <View style={styles.philosophyBorderLine} />
          </BlurView>
        </Animated.View>

        {/* 3. FEATURED COUTURE CAROUSEL */}
        <View style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>FEATURED CREATIONS</Text>
              <Text style={styles.sectionTitle}>Curated Couture</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/products')} style={styles.viewAllBtn}>
              <Text style={styles.viewAllText}>SEE ALL</Text>
              <ArrowRight size={10} color={COLORS.gold} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredCarousel}
            snapToInterval={SCREEN_WIDTH * 0.72 + SPACING.md}
            decelerationRate="fast"
          >
            {featuredProducts.map((item) => (
              <View key={item.id} style={styles.featuredCardWrapper}>
                <ProductCard product={item} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 4. ARTISAN RITUAL TIMELINE */}
        <View style={styles.ritualSection}>
          <Text style={styles.sectionEyebrowCenter}>OUR PROCESS</Text>
          <Text style={styles.sectionTitleCenter}>The Artisan Ritual</Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.ritualCarousel}
            snapToInterval={280 + SPACING.md}
            decelerationRate="fast"
          >
            {PROCESS_STEPS.map((step) => (
              <View key={step.num} style={styles.ritualCard}>
                <Text style={styles.ritualNumber}>{step.num}</Text>
                <Text style={styles.ritualStepTitle}>{step.title}</Text>
                <Text style={styles.ritualStepDesc}>{step.desc}</Text>
                <View style={styles.ritualLine} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 5. EDITORIAL STORY BANNER */}
        <View style={styles.campaignBanner}>
          <Image
            source={require('../../../assets/images/cat-festive.jpg')}
            style={styles.campaignImage}
            resizeMode="cover"
          />
          <View style={styles.campaignOverlay} />
          <View style={styles.campaignContent}>
            <Text style={styles.campaignEyebrow}>CAMPAIGN SPOTLIGHT</Text>
            <Text style={styles.campaignTitle}>The Spring Ivory Edit</Text>
            <Text style={styles.campaignDesc}>
              A study in soft pastels, hand-embroidered floral zardosi, and unhurried craftsmanship.
            </Text>
            <LuxuryButton
              title="Explore Edit"
              variant="outline"
              style={styles.campaignBtn}
              textStyle={{ color: COLORS.white }}
              onPress={() => router.push('/products')}
            />
          </View>
        </View>

        {/* 6. HERITAGE CRAFT SECTION */}
        <View style={styles.heritageSection}>
          <View style={styles.heritageImageWrapper}>
            <Image
              source={require('../../../assets/images/about.png')}
              style={styles.heritageImage}
              resizeMode="cover"
            />
            <View style={styles.heritageImageBorder} />
          </View>
          <View style={styles.heritageContent}>
            <Text style={styles.sectionEyebrow}>THE HANDS BEHIND SANJH</Text>
            <Text style={styles.heritageTitle}>A mother’s devotion, stitched slowly.</Text>
            <Text style={styles.heritageText}>
              Sanjh Boutique began in 2014 as a mother’s quiet passion for crafting custom bridal lehengas and festive wear. What started as personal designs for family grew into a trusted home atelier, driven entirely by word-of-mouth.
            </Text>
            <TouchableOpacity onPress={() => router.push('/profile')} style={styles.storyLink}>
              <Text style={styles.storyLinkText}>READ COMPLETE STORY</Text>
              <ArrowRight size={10} color={COLORS.gold} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 7. TESTIMONIAL EXPERIENCE */}
        <View style={styles.testimonialSection}>
          <Text style={styles.sectionEyebrowCenter}>TESTIMONIALS</Text>
          <Text style={styles.sectionTitleCenter}>Words from our Brides</Text>
          
          {TESTIMONIALS.map((t, idx) => (
            <View key={idx} style={styles.testimonialCard}>
              <Text style={styles.testimonialQuote}>"{t.quote}"</Text>
              <View style={styles.testimonialDivider} />
              <Text style={styles.testimonialAuthor}>
                {t.name.toUpperCase()}  •  <Text style={{ color: COLORS.gold }}>{t.meta.toUpperCase()}</Text>
              </Text>
            </View>
          ))}
        </View>

        {/* 8. JOURNAL PREVIEW */}
        <View style={styles.journalSection}>
          <Text style={styles.sectionEyebrowCenter}>STUDIO JOURNAL</Text>
          <Text style={styles.sectionTitleCenter}>Atelier Glimpses</Text>
          
          <View style={styles.journalGrid}>
            <View style={styles.journalRow}>
              <Image source={require('../../../assets/images/cat-bridal.jpg')} style={styles.journalThumb} />
              <Image source={require('../../../assets/images/cat-reception.jpg')} style={styles.journalThumb} />
            </View>
            <View style={styles.journalRow}>
              <Image source={require('../../../assets/images/cat-blouse.jpg')} style={styles.journalThumb} />
              <Image source={require('../../../assets/images/cat-indowestern.jpg')} style={styles.journalThumb} />
            </View>
          </View>
        </View>

        {/* 9. ATELIER INVITATION CTA */}
        <View style={styles.ctaSection}>
          <Image
            source={require('../../../assets/images/craft-hands.jpg')}
            style={styles.ctaBgImage}
            resizeMode="cover"
          />
          <View style={styles.ctaOverlay} />
          <View style={styles.ctaContent}>
            <Text style={styles.ctaEyebrow}>BESPOKE DESIGN</Text>
            <Text style={styles.ctaTitle}>Let’s weave your story together.</Text>
            <Text style={styles.ctaDesc}>
              Whether it is your wedding day lehenga or a reconstructed family heirloom, we are here to listen.
            </Text>
            <LuxuryButton
              title="Begin Design Inquiry"
              variant="solid"
              style={styles.ctaBtn}
              onPress={() => router.push('/chat')}
            />
          </View>
        </View>

        {/* 10. PREMIUM FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>ATELIER SANJH</Text>
          <Text style={styles.footerNoteText}>HANDCRAFTED WITH INTENTION</Text>
          <Text style={styles.footerCopy}>© 2026 Atelier Sanjh. All Rights Reserved.</Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  ambientBlob: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    filter: Platform.OS === 'ios' ? 'blur(60px)' : undefined, // Android does not support blur filter natively on absolute views
    opacity: 0.18,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    backgroundColor: 'rgba(250, 249, 246, 0.65)',
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(197, 160, 89, 0.18)',
    zIndex: 100,
  },
  brandTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 4,
  },
  brandSubtitle: {
    fontSize: 7.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 3,
    marginTop: 1,
  },
  scrollContent: {
    paddingTop: 80,
    paddingBottom: 110, // Account for floating tab bar height
  },
  heroSection: {
    height: 440,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: COLORS.champagne,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(31, 27, 26, 0.42)',
  },
  heroInnerBorder: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    bottom: 10,
    borderWidth: 0.5,
    borderColor: 'rgba(250, 249, 246, 0.28)',
  },
  heroContent: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.xl,
    right: SPACING.xl,
  },
  heroEyebrow: {
    color: COLORS.gold,
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 2.2,
    marginBottom: SPACING.xs,
  },
  heroTitle: {
    color: COLORS.ivory,
    fontSize: 27,
    fontWeight: '700',
    lineHeight: 33,
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
  },
  heroDescription: {
    color: COLORS.champagne,
    fontSize: 11,
    lineHeight: 16,
    opacity: 0.85,
    marginBottom: SPACING.md,
    fontWeight: '400',
  },
  heroButton: {
    borderColor: COLORS.ivory,
    alignSelf: 'flex-start',
  },
  philosophyContainer: {
    marginTop: -30,
    marginHorizontal: SPACING.lg,
    zIndex: 10,
    borderRadius: LAYOUT.borderRadius.sm,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    backgroundColor: 'transparent',
  },
  philosophyGlass: {
    padding: SPACING.xl,
    alignItems: 'center',
    backgroundColor: 'rgba(250, 249, 246, 0.72)',
  },
  philosophyIcon: {
    marginBottom: SPACING.xs,
  },
  philosophyEyebrow: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  philosophyTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: SPACING.xs,
  },
  philosophyText: {
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '400',
  },
  philosophyBorderLine: {
    width: 40,
    height: 0.5,
    backgroundColor: COLORS.gold,
    marginTop: SPACING.md,
    opacity: 0.5,
  },
  featuredSection: {
    marginTop: SPACING.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionEyebrow: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  viewAllText: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  featuredCarousel: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.xs,
    gap: SPACING.md,
  },
  featuredCardWrapper: {
    width: SCREEN_WIDTH * 0.72,
  },
  ritualSection: {
    marginTop: SPACING.xxl,
  },
  sectionEyebrowCenter: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 2,
    textAlign: 'center',
  },
  sectionTitleCenter: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  ritualCarousel: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.xs,
    gap: SPACING.md,
  },
  ritualCard: {
    width: 280,
    backgroundColor: COLORS.white,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.lg,
    justifyContent: 'space-between',
    minHeight: 180,
  },
  ritualNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: 'rgba(197, 160, 89, 0.22)',
    marginBottom: SPACING.xs,
  },
  ritualStepTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  ritualStepDesc: {
    fontSize: 11,
    lineHeight: 15,
    color: COLORS.mutedBrown,
  },
  ritualLine: {
    width: 30,
    height: 0.5,
    backgroundColor: COLORS.gold,
    marginTop: SPACING.md,
    opacity: 0.5,
  },
  campaignBanner: {
    margin: SPACING.lg,
    marginTop: SPACING.xxl,
    height: 300,
    borderRadius: LAYOUT.borderRadius.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  campaignImage: {
    width: '100%',
    height: '100%',
  },
  campaignOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(31, 27, 26, 0.45)',
  },
  campaignContent: {
    position: 'absolute',
    bottom: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  campaignEyebrow: {
    fontSize: 7.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 2,
  },
  campaignTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.ivory,
    marginBottom: 2,
  },
  campaignDesc: {
    fontSize: 10.5,
    lineHeight: 15,
    color: COLORS.champagne,
    opacity: 0.85,
    marginBottom: SPACING.md,
  },
  campaignBtn: {
    alignSelf: 'flex-start',
    borderColor: COLORS.ivory,
  },
  heritageSection: {
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
  heritageImageWrapper: {
    height: 250,
    width: '100%',
    borderRadius: LAYOUT.borderRadius.sm,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: COLORS.champagne,
  },
  heritageImage: {
    width: '100%',
    height: '100%',
  },
  heritageImageBorder: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
  },
  heritageContent: {
    marginTop: SPACING.md,
  },
  heritageTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: SPACING.xs,
  },
  heritageText: {
    fontSize: 11,
    lineHeight: 16.5,
    color: COLORS.mutedBrown,
    marginBottom: SPACING.md,
  },
  storyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  storyLinkText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  testimonialSection: {
    marginTop: SPACING.xxl,
    backgroundColor: COLORS.nearBlack,
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  testimonialCard: {
    backgroundColor: 'rgba(250, 249, 246, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  testimonialQuote: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.champagne,
    fontStyle: 'italic',
  },
  testimonialDivider: {
    height: 0.5,
    backgroundColor: COLORS.gold,
    marginVertical: SPACING.md,
    opacity: 0.3,
  },
  testimonialAuthor: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 1.2,
  },
  journalSection: {
    marginTop: SPACING.xxl,
  },
  journalGrid: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  journalRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  journalThumb: {
    flex: 1,
    height: 120,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  ctaSection: {
    margin: SPACING.lg,
    marginTop: SPACING.xxl,
    height: 260,
    borderRadius: LAYOUT.borderRadius.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  ctaBgImage: {
    width: '100%',
    height: '100%',
  },
  ctaOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(31, 27, 26, 0.65)',
  },
  ctaContent: {
    position: 'absolute',
    inset: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaEyebrow: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  ctaDesc: {
    fontSize: 10.5,
    lineHeight: 15,
    color: COLORS.champagne,
    textAlign: 'center',
    opacity: 0.85,
    marginBottom: SPACING.md,
  },
  ctaBtn: {
    width: '80%',
  },
  footer: {
    marginTop: SPACING.xxl,
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
  },
  footerLogo: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 3,
  },
  footerNoteText: {
    fontSize: 7.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    marginTop: 2,
  },
  footerCopy: {
    fontSize: 8,
    color: COLORS.mutedBrown,
    marginTop: 6,
    letterSpacing: 0.5,
  },
});
