import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Modal, Dimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Scissors, Sparkles, Crown, Gem, Gift, Flower2, ArrowRight, X, Calendar } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from '../components/LuxuryButton';

const { width } = Dimensions.get('window');

interface Subservice {
  name: string;
  desc: string;
  img: any;
}

interface Service {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ size: number; color: string }>;
  items: string[];
  subservices: Subservice[];
}

const SERVICES_DATA: Service[] = [
  {
    id: "s-1",
    title: "Bespoke Custom Tailoring",
    desc: "Immersive silhouette consultations tailored slowly to your posture, styling preference, and celebrations.",
    icon: Scissors,
    items: ["Made-to-measure silhouettes", "One-on-one fitting sessions", "Personal style consultation", "Curated fabric sourcing"],
    subservices: [
      {
        name: "Custom Outfits & Silhouette Sketching",
        desc: "Interactive sketch consultations mapping out your design ideas, body proportions, and panels before stitching.",
        img: require('../../assets/images/cat-traditional.jpg'),
      },
      {
        name: "Fabric & Material Curation",
        desc: "Personalized sourcing of raw silks, organza, georgette, and brocades to perfectly complement the design silhouette.",
        img: require('../../assets/images/craft-hands.jpg'),
      }
    ]
  },
  {
    id: "s-2",
    title: "Hand Embroidery & Needlework",
    desc: "Intricate texture detailing and generational zari work hand-stitched slowly over hundreds of hours by master regional karigars.",
    icon: Sparkles,
    items: ["Traditional zari work", "Generational dabka wire", "Delicate hand-sewn pearls", "Aari needlework textures"],
    subservices: [
      {
        name: "Zardozi & Dabka Artistry",
        desc: "Classic metallic embroidery using gold-coated wire, springs, and beads, hand-sewn by master karigars.",
        img: require('../../assets/images/craft-hands.jpg'),
      },
      {
        name: "Aari & Sequins Stitching",
        desc: "Intricate chain-stitch embroidery and shimmering sequins highlights to create modern, light-catching textures.",
        img: require('../../assets/images/cat-festive.jpg'),
      }
    ]
  },
  {
    id: "s-3",
    title: "The Bridal Chapter",
    desc: "Dreamy, floor-sweeping bridal ensembles designed to encapsulate the sheer poetry of your heritage wedding celebrations.",
    icon: Crown,
    items: ["Handcrafted bridal lehengas", "Bespoke bridal blouses", "Custom draped sarees", "Personalized fitting trials"],
    subservices: [
      {
        name: "Heritage Bridal Lehenga",
        desc: "A handcrafted raw silk lehenga panels featuring gold zari, sequins, and personalized dupatta borders made to fit you perfectly.",
        img: require('../../assets/images/hero-bride.jpg'),
      },
      {
        name: "Bridal Blouse & Bodices",
        desc: "Precision Sweetheart and scoop necklines featuring custom dabka work and heavy pearl embroideries on the sleeves.",
        img: require('../../assets/images/cat-blouse.jpg'),
      }
    ]
  },
  {
    id: "s-4",
    title: "Contemporary Gowns & Drapes",
    desc: "Sleek contemporary structures and satin gowns tailored with custom draping for reception and sangeet celebrations.",
    icon: Gem,
    items: ["Sculpted silk gowns", "Asymmetric modern capes", "Liquid-silk cocktail drapes", "Corset structure panels"],
    subservices: [
      {
        name: "Sculpted Reception Gowns",
        desc: "Italian satin and tulle gowns designed with internal corsetry, draped satin sashes, and long trains.",
        img: require('../../assets/images/cat-reception.jpg'),
      },
      {
        name: "Indo-Western Co-ord Sets",
        desc: "Asymmetrical capes, draped georgette shirts, and modal silk trousers that mix modern patterns with ethnic detailing.",
        img: require('../../assets/images/cat-indowestern.jpg'),
      }
    ]
  },
  {
    id: "s-5",
    title: "Festive & Celebratory Wear",
    desc: "Lightweight, breathable, and colorful occasion wear optimized to dance, celebrate, and capture beautiful photographs.",
    icon: Gift,
    items: ["Haldi & Mehendi crop sets", "Fluid circular skirts", "Hand-tailored silk jackets", "Vibrant celebratory fabrics"],
    subservices: [
      {
        name: "Festive Kurta & Anarkali Sets",
        desc: "Premium festive wear in vibrant shades with subtle Gota Patti borders and hand-tailored seams.",
        img: require('../../assets/images/cat-festive.jpg'),
      },
      {
        name: "Haldi & Mehendi Ensembles",
        desc: "Lightweight, yellow and green crop top skirts, jackets, and dhoti drapes optimized for joyful functions.",
        img: require('../../assets/images/cat-indowestern.jpg'),
      }
    ]
  },
  {
    id: "s-6",
    title: "Heritage Silhouettes & Weaves",
    desc: "Time-honored Indian traditional wear and premium handloom sets carrying family heirloom elegance since 2014.",
    icon: Flower2,
    items: ["Pure Banarasi Katan silk", "Lightweight Chanderi suits", "Traditional regional skirts", "Custom tailored borders"],
    subservices: [
      {
        name: "Bespoke Traditional Suits",
        desc: "Pure Banarasi and Chanderi suits tailored in straight, floor-length, or short Patiala formats.",
        img: require('../../assets/images/cat-traditional.jpg'),
      },
      {
        name: "Heavy Lehenga & Saree Styling",
        desc: "Classic regional skirts and pre-draped sarees structured for comfort, posture, and traditional aesthetics.",
        img: require('../../assets/images/cat-bridal.jpg'),
      }
    ]
  }
];

export default function ServicesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleBookConsultation = (serviceName?: string) => {
    setSelectedService(null);
    router.push({
      pathname: '/contact',
      params: serviceName ? { service: serviceName } : {}
    });
  };

  return (
    <View style={styles.safeArea}>
      {/* Floating Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={styles.headerCircleBtn}
        >
          <ChevronLeft size={20} color={COLORS.nearBlack} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>THE COUTURE JOURNEY</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Intro Hero Section */}
        <View style={styles.heroContainer}>
          <Text style={styles.eyebrow}>THE CUSTOM ATELIER</Text>
          <Text style={styles.heroTitle}>Silhouettes shaped around your story.</Text>
          <Text style={styles.heroDesc}>
            A personalized couture experience where every fitting, fabric selection, and handloom detail is designed slowly around the woman wearing it. We guide you from first sketches to final celebratory moments.
          </Text>
        </View>

        {/* Services Cards List */}
        <View style={styles.gridContainer}>
          {SERVICES_DATA.map((s) => {
            const Icon = s.icon;
            return (
              <View key={s.id} style={[styles.serviceCard, SHADOWS.darkSoft]}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconContainer}>
                    <Icon size={20} color={COLORS.gold} />
                  </View>
                  <Text style={styles.cardTitle}>{s.title}</Text>
                </View>
                
                <Text style={styles.cardDesc}>{s.desc}</Text>
                
                <View style={styles.bulletsContainer}>
                  {s.items.map((bullet, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <View style={styles.bulletPoint} />
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSelectedService(s)}
                  style={styles.exploreBtn}
                >
                  <Text style={styles.exploreBtnText}>EXPLORE THE EXPERIENCE</Text>
                  <ArrowRight size={12} color={COLORS.nearBlack} />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Couture Journey Steps */}
        <View style={styles.journeySection}>
          <Text style={styles.sectionEyebrow}>THE UNHURRIED WAY</Text>
          <Text style={styles.sectionTitle}>A Guided Consultation Journey</Text>
          <Text style={styles.sectionDesc}>
            We believe design requires time, conversation, and care. From your first thoughts to the day of your celebration, we guide you carefully through four custom stages.
          </Text>

          <View style={styles.stepsContainer}>
            {[
              {
                step: "01",
                title: "Style Consultation",
                desc: "We discuss your personal dreams, wedding themes, and body mapping details over warm cups of chai."
              },
              {
                step: "02",
                title: "Sketch & Sourcing",
                desc: "We curate handloom fabrics, silk threads, and sketch unique silhouettes customized to your posture."
              },
              {
                step: "03",
                title: "Karigar Artistry",
                desc: "Regional master artisans craft your panels over hundreds of hours of delicate hand-needlework."
              },
              {
                step: "04",
                title: "One-on-One Fitting",
                desc: "We host customized fitting trials and execute final tailored parameters before premium hand-delivery."
              }
            ].map((step, idx) => (
              <View key={idx} style={styles.stepCard}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepNumber}>{step.step}</Text>
                  <Text style={styles.stepLabel}>CHAPTER</Text>
                </View>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescText}>{step.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* CTA Bottom Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaEyebrow}>MOTHER-FOUNDED SINCE 2014</Text>
          <Text style={styles.ctaTitle}>Not sure where to begin? We'll guide you.</Text>
          <Text style={styles.ctaDesc}>
            From first sketches to final fitting trials, our mother-founded studio takes care of every detail, ensuring a warm, personal fitting room experience built entirely on trust.
          </Text>
          <LuxuryButton
            title="Book a Personal Consultation"
            variant="solid"
            onPress={() => handleBookConsultation()}
            style={styles.ctaBtn}
          />
        </View>
      </ScrollView>

      {/* Services Detail Modal Drawer */}
      <Modal
        visible={selectedService !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedService(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalEyebrow}>SERVICE PORTFOLIO</Text>
                <Text style={styles.modalTitleText}>{selectedService?.title}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedService(null)}
                style={styles.modalCloseBtn}
              >
                <X size={20} color={COLORS.nearBlack} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
              <Text style={styles.modalDescText}>{selectedService?.desc}</Text>

              <Text style={styles.specialtiesTitle}>SPECIALIZED DESIGN CHAPTERS</Text>

              {selectedService?.subservices.map((sub, idx) => (
                <View key={idx} style={styles.subserviceBox}>
                  <Image source={sub.img} style={styles.subserviceImage} resizeMode="cover" />
                  <View style={styles.subserviceTextContainer}>
                    <Text style={styles.subserviceName}>{sub.name}</Text>
                    <Text style={styles.subserviceDesc}>{sub.desc}</Text>
                    
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => handleBookConsultation(sub.name)}
                      style={styles.subBookBtn}
                    >
                      <Text style={styles.subBookText}>DISCUSS YOUR DESIGN</Text>
                      <Calendar size={11} color={COLORS.gold} />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <LuxuryButton
                title="Return to Services"
                variant="outline"
                onPress={() => setSelectedService(null)}
                style={styles.modalReturnBtn}
              />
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
  heroContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    textAlign: 'center',
  },
  eyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 1,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: SPACING.sm,
  },
  heroDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    paddingHorizontal: SPACING.sm,
  },
  gridContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.lg,
    marginTop: SPACING.md,
  },
  serviceCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.18)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(197, 160, 89, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 0.5,
  },
  cardDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.md,
  },
  bulletsContainer: {
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulletPoint: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.gold,
    marginRight: SPACING.sm,
  },
  bulletText: {
    fontSize: 11,
    color: COLORS.nearBlack,
    fontWeight: '400',
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
  },
  exploreBtnText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.nearBlack,
    letterSpacing: 1.5,
  },
  journeySection: {
    marginTop: SPACING.xxl,
    backgroundColor: COLORS.champagne,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
  sectionEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2.5,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  sectionDesc: {
    fontSize: 11.5,
    lineHeight: 17,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    paddingHorizontal: SPACING.md,
    fontWeight: '300',
    marginBottom: SPACING.xl,
  },
  stepsContainer: {
    gap: SPACING.md,
  },
  stepCard: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    padding: SPACING.lg,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(197, 160, 89, 0.2)',
    paddingBottom: 6,
    marginBottom: SPACING.sm,
  },
  stepNumber: {
    fontSize: 22,
    fontWeight: '300',
    color: COLORS.gold,
    marginRight: 6,
  },
  stepLabel: {
    fontSize: 8,
    fontWeight: '500',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
  },
  stepTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  stepDescText: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  ctaSection: {
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
  },
  ctaEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  ctaDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.sm,
  },
  ctaBtn: {
    width: '100%',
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
    fontSize: 16,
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
  modalDescText: {
    fontSize: 12.5,
    lineHeight: 19,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.xl,
  },
  specialtiesTitle: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginBottom: SPACING.lg,
  },
  subserviceBox: {
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    borderRadius: LAYOUT.borderRadius.sm,
    backgroundColor: COLORS.ivory,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  subserviceImage: {
    width: '100%',
    height: 160,
  },
  subserviceTextContainer: {
    padding: SPACING.lg,
  },
  subserviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  subserviceDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.md,
  },
  subBookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  subBookText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1,
  },
  modalReturnBtn: {
    marginTop: SPACING.lg,
    width: '100%',
  },
});
