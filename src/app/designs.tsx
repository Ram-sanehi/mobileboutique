import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Modal, Linking, Alert, Dimensions, Animated } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, X, ArrowLeft, Sparkles, Send, Calendar } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from '../components/LuxuryButton';

const { width } = Dimensions.get('window');

interface Design {
  id: string;
  title: string;
  img: any;
  cat: string;
  desc: string;
  specs: string[];
}

const CATEGORIES_LIST = [
  {
    name: "The Bridal Chapter",
    desc: "Dreamy, floor-sweeping silhouettes crafted for moments that become lifelong memories. Hand-embroidered over hundreds of hours on raw silk to trace your personal story.",
    img: require('../../assets/images/cat-bridal.jpg'),
  },
  {
    name: "Heritage Courts & Silhouettes",
    desc: "Time-honored weaves and classical ensembles carrying the quiet luxury of traditional Varanasi pit-looms. Designed to feel like a timeless family heirloom.",
    img: require('../../assets/images/cat-traditional.jpg'),
  },
  {
    name: "Artisan Needlework & Blouses",
    desc: "Intricately tailored blouses detailed with bullion roses, zardozi work, and delicate beadwork, acting as a second skin for your celebratory days.",
    img: require('../../assets/images/cat-blouse.jpg'),
  },
  {
    name: "Modern Silhouette & Drapes",
    desc: "Effortless contemporary drapes and liquid-silk gowns designed for warm reception evenings, sangeet celebrations, and modern cocktails.",
    img: require('../../assets/images/cat-reception.jpg'),
  },
];

const DESIGNS_DATA: Design[] = [
  {
    id: "dc-1",
    title: "The Noor Jahan Red Lehenga",
    img: require('../../assets/images/cat-bridal.jpg'),
    cat: "The Bridal Chapter",
    desc: "A breathtaking silk silhouette featuring twenty-four individual panels, traditional floral vines woven in pure gold zari, and finished with a rich velvet border.",
    specs: ["Fabric: Heavy Raw Silk & Velvet", "Artistry: Pure Zari & Hand-sewn Seed Pearls", "Drape: Double-dupatta traditional style"]
  },
  {
    id: "dc-2",
    title: "Ethereal Ivory Shakuntala Lehenga",
    img: require('../../assets/images/hero-bride.jpg'),
    cat: "The Bridal Chapter",
    desc: "An ivory silk organza dream adorned with delicate hand-drawn Resham needlework and subtle glass beads, catching soft morning sunlight beautifully.",
    specs: ["Fabric: Pure Silk Organza", "Artistry: Hand-sewn Resham & Micro-beads", "Drape: Dramatic flared trail drape"]
  },
  {
    id: "dc-3",
    title: "The Oudh Heritage Suit",
    img: require('../../assets/images/cat-traditional.jpg'),
    cat: "Heritage Courts & Silhouettes",
    desc: "Woven slowly on traditional pit-looms, this Banarasi Katan silk salwar suit pairs classic gold-thread borders with a lightweight, flowing organza drape.",
    specs: ["Fabric: Handloomed Banarasi Katan Silk", "Artistry: Traditional Zari Jacquard weave", "Drape: Straight-cut customized fit"]
  },
  {
    id: "dc-4",
    title: "The Kesariya Festive Lehenga",
    img: require('../../assets/images/cat-festive.jpg'),
    cat: "Heritage Courts & Silhouettes",
    desc: "A vibrant mustard gold silhouette with generous paneling in handloom tussar silk, detailed with traditional gold borders.",
    specs: ["Fabric: Premium Tussar Silk", "Artistry: Delicate gold-border piping", "Drape: Made-to-measure circular panels"]
  },
  {
    id: "dc-5",
    title: "The Peacock Motif Velvet Blouse",
    img: require('../../assets/images/cat-blouse.jpg'),
    cat: "Artisan Needlework & Blouses",
    desc: "A deep jewel-toned velvet blouse featuring detailed peacock embroidery across the back panels using kora and dabka thread artistry.",
    specs: ["Fabric: Silk Velvet base", "Artistry: Generational Dabka & Nakshi work", "Fit: Sweetheart neck custom tailored to your posture"]
  },
  {
    id: "dc-6",
    title: "Minimal Ivory Chanderi Blouse",
    img: require('../../assets/images/craft-hands.jpg'),
    cat: "Artisan Needlework & Blouses",
    desc: "An unhurried ivory Chanderi blouse styled with delicate loop-button detailing and subtle handloom gold borders.",
    specs: ["Fabric: Pure Chanderi Silk", "Artistry: Fine Aari-stitch gold borders", "Fit: Elbow-sleeve customized high neck"]
  },
  {
    id: "dc-7",
    title: "The Twilight Reception Gown",
    img: require('../../assets/images/cat-reception.jpg'),
    cat: "Modern Silhouette & Drapes",
    desc: "A liquid-gold draped gown structured with a soft satin waist, sculpted boning support, and a sweeping elegant train.",
    specs: ["Fabric: Premium Satin & Silk Tulle", "Artistry: Hand-sewn glass bead details", "Drape: Fluid asymmetrical side drape"]
  },
  {
    id: "dc-8",
    title: "Asymmetric Cape Set",
    img: require('../../assets/images/cat-indowestern.jpg'),
    cat: "Modern Silhouette & Drapes",
    desc: "A contemporary silhouette matching draped modal-silk trousers with a sheer flowing cape, decorated with subtle gold thread motifs.",
    specs: ["Fabric: Modal Satin & sheer Georgette", "Artistry: Delicate hand-finished mirror borders", "Drape: Flowing layered cape silhouette"]
  }
];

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

export default function DesignsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedCategory !== null) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [selectedCategory]);

  const filteredDesigns = selectedCategory
    ? DESIGNS_DATA.filter((d) => d.cat === selectedCategory)
    : [];

  const handleWhatsAppConsultation = (designTitle: string) => {
    const text = `Hello Sanjh Boutique, I am interested in customizing the design: ${designTitle}.`;
    const url = `https://wa.me/919214517402?text=${encodeURIComponent(text)}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Contact Error', 'WhatsApp is not installed on this device.');
      }
    });
  };

  const handleBookStudio = (designTitle: string) => {
    setSelectedDesign(null);
    router.push({
      pathname: '/contact',
      params: { service: `Bridal Consultation: ${designTitle}` }
    });
  };

  return (
    <View style={styles.safeArea}>
      {/* Floating Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12), height: 52 + insets.top }]}>
        {selectedCategory !== null ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setSelectedCategory(null)}
            style={styles.headerCircleBtn}
          >
            <ArrowLeft size={20} color={COLORS.nearBlack} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.back()}
            style={styles.headerCircleBtn}
          >
            <ChevronLeft size={20} color={COLORS.nearBlack} />
          </TouchableOpacity>
        )}
        <Text style={styles.headerTitle}>THE INSPIRATION ARCHIVE</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {selectedCategory === null ? (
          /* Tier 1: Category Index View */
          <View>
            {/* Intro header block */}
            <View style={styles.introContainer}>
              <Text style={styles.eyebrow}>THE INSPIRATION EDIT</Text>
              <Text style={styles.introTitle}>Designs that linger.</Text>
              <Text style={styles.introDesc}>
                A visual diary of celebrations, craftsmanship, and unhurried design. Every silhouette in our archive is crafted slowly by hand, carrying the warmth of mother-led attention and the dedication of our regional master artisans. We invite you to dream, imagine your bridal moment, and let us weave your story into fabric.
              </Text>
            </View>

            {/* Mother-founded philosophy banner */}
            <View style={styles.philosophyBox}>
              <Text style={styles.philosophyEyebrow}>OUR STUDIO PHILOSOPHY</Text>
              <Text style={styles.philosophyTitle}>Mother-Founded, Artisan-Led, Built on Trust since 2014</Text>
              <Text style={styles.philosophyDesc}>
                Sanjh was born in Ambedkar Nagar from a mother's passion for traditional Indian craftsmanship and deeply personal relationships. We do not believe in mass production. Our dedication to unhurried custom design means every drape, stitch, and pearl placement is crafted specifically for you, creating silhouettes that stay with you forever.
              </Text>
            </View>

            {/* Category selection list */}
            <View style={styles.categoriesListContainer}>
              {CATEGORIES_LIST.map((cat, idx) => (
                <View key={idx} style={[styles.categoryCard, SHADOWS.darkSoft]}>
                  <Image source={cat.img} style={styles.categoryImage} resizeMode="cover" />
                  <View style={styles.categoryContent}>
                    <Text style={styles.categoryCardName}>{cat.name}</Text>
                    <Text style={styles.categoryCardDesc}>{cat.desc}</Text>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => setSelectedCategory(cat.name)}
                      style={styles.exploreCategoryBtn}
                    >
                      <Text style={styles.exploreCategoryText}>EXPLORE DESIGNS</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : (
          /* Tier 2: Category Designs Grid View */
          <View>
            <View style={styles.categoryDetailsHeader}>
              <Text style={styles.eyebrow}>DESIGN PORTFOLIO</Text>
              <Text style={styles.categoryTitle}>{selectedCategory}</Text>
              <Text style={styles.categoryDescText}>
                {CATEGORIES_LIST.find((c) => c.name === selectedCategory)?.desc}
              </Text>
            </View>

            <View style={styles.designsGrid}>
              {loading ? (
                <>
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </>
              ) : (
                filteredDesigns.map((design) => (
                  <View key={design.id} style={[styles.designGridCard, SHADOWS.darkSoft]}>
                    <Image source={design.img} style={styles.designImage} resizeMode="cover" />
                    <View style={styles.designContent}>
                      <Text style={styles.designCatText}>{design.cat.toUpperCase()}</Text>
                      <Text style={styles.designTitleText}>{design.title}</Text>
                      <Text numberOfLines={2} style={styles.designDescText}>{design.desc}</Text>
                      
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => setSelectedDesign(design)}
                        style={styles.exploreDesignBtn}
                      >
                        <Text style={styles.exploreDesignText}>EXPLORE THE DESIGN</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Design Detail Modal Drawer */}
      <Modal
        visible={selectedDesign !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedDesign(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalEyebrow}>{selectedDesign?.cat.toUpperCase()}</Text>
                <Text style={styles.modalTitleText}>{selectedDesign?.title}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedDesign(null)}
                style={styles.modalCloseBtn}
              >
                <X size={20} color={COLORS.nearBlack} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
              <Image source={selectedDesign?.img} style={styles.modalDesignImg} resizeMode="cover" />
              
              <Text style={styles.modalImgCaption}>Designed for celebrations filled with meaning</Text>
              
              <Text style={styles.modalDescText}>{selectedDesign?.desc}</Text>

              <View style={styles.specsDivider} />

              <Text style={styles.specsTitle}>ARTISAN TAILORING & CRAFTSMANSHIP</Text>
              <View style={styles.specsContainer}>
                {selectedDesign?.specs.map((spec, index) => (
                  <View key={index} style={styles.specRow}>
                    <View style={styles.specDot} />
                    <Text style={styles.specText}>{spec}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.specsDivider} />

              <Text style={styles.quoteCaption}>
                "Crafted for brides who value unhurried elegance and timeless stories."
              </Text>

              <View style={styles.modalCtaRow}>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => handleWhatsAppConsultation(selectedDesign!.title)}
                  style={styles.whatsappBtn}
                >
                  <Text style={styles.whatsappBtnText}>BEGIN JOURNEY (WHATSAPP)</Text>
                  <Send size={12} color={COLORS.white} />
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleBookStudio(selectedDesign!.title)}
                  style={styles.studioBtn}
                >
                  <Text style={styles.studioBtnText}>Book a Studio Consultation</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  philosophyBox: {
    backgroundColor: COLORS.champagne,
    marginHorizontal: SPACING.lg,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  philosophyEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2.5,
    marginBottom: SPACING.xs,
  },
  philosophyTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 6,
  },
  philosophyDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
  },
  categoriesListContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xl,
  },
  categoryCard: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.18)',
    overflow: 'hidden',
  },
  categoryImage: {
    width: '100%',
    height: 240,
  },
  categoryContent: {
    padding: SPACING.xl,
  },
  categoryCardName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: 6,
  },
  categoryCardDesc: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.xl,
  },
  exploreCategoryBtn: {
    width: '100%',
    backgroundColor: COLORS.nearBlack,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    borderRadius: LAYOUT.borderRadius.sm,
  },
  exploreCategoryText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 2,
  },
  categoryDetailsHeader: {
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  categoryDescText: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  designsGrid: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xl,
    paddingTop: SPACING.xl,
  },
  designGridCard: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.18)',
    overflow: 'hidden',
  },
  designImage: {
    width: '100%',
    height: 280,
  },
  designContent: {
    padding: SPACING.lg,
  },
  designCatText: {
    fontSize: 7.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 2,
  },
  designTitleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  designDescText: {
    fontSize: 11,
    lineHeight: 15,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.lg,
  },
  exploreDesignBtn: {
    width: '100%',
    borderWidth: 0.5,
    borderColor: COLORS.border,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderRadius: LAYOUT.borderRadius.sm,
  },
  exploreDesignText: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 26, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: LAYOUT.borderRadius.md,
    borderTopRightRadius: LAYOUT.borderRadius.md,
    maxHeight: '90%',
    paddingBottom: SPACING.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.xl,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  modalEyebrow: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 2,
  },
  modalTitleText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.ivory,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  modalScroll: {
    padding: SPACING.xl,
  },
  modalDesignImg: {
    width: '100%',
    height: 300,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
  },
  modalImgCaption: {
    fontSize: 9,
    fontStyle: 'italic',
    color: COLORS.mutedBrown,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: SPACING.xl,
  },
  modalDescText: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  specsDivider: {
    height: 0.5,
    backgroundColor: 'rgba(197, 160, 89, 0.25)',
    marginVertical: SPACING.lg,
  },
  specsTitle: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginBottom: SPACING.md,
  },
  specsContainer: {
    gap: SPACING.xs,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  specDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.gold,
    marginRight: 8,
  },
  specText: {
    fontSize: 11,
    color: COLORS.nearBlack,
  },
  quoteCaption: {
    fontSize: 10,
    fontStyle: 'italic',
    color: COLORS.mutedBrown,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  modalCtaRow: {
    gap: SPACING.md,
  },
  whatsappBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.nearBlack,
    paddingVertical: SPACING.md,
    borderRadius: LAYOUT.borderRadius.sm,
  },
  whatsappBtnText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 1.5,
  },
  studioBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  studioBtnText: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.gold,
    textDecorationLine: 'underline',
  },
  skeletonCard: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    marginBottom: SPACING.md,
  },
});
