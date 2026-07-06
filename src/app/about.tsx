import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, LayoutAnimation, Platform, UIManager } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronDown, Sparkles } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from '../components/LuxuryButton';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const STEPS = [
  { t: "Style Conversation", d: "We sit together to understand your personal dreams, wedding themes, and styling preferences." },
  { t: "Body Mapping", d: "Precise measurements and posture analysis to plan a silhouette that fits you naturally." },
  { t: "Silhouette Sketching", d: "Hand-drawn sketches detailing panels, necklines, and drapes to visualize the final look." },
  { t: "Material Curation", d: "Sourcing premium raw silks, handloom brocades, and delicate organzas specifically for you." },
  { t: "Master Needlework", d: "Generational zari, dabka, and pearl embroidery slowly worked by our master karigars." },
  { t: "First Fitting Trial", d: "A dedicated fitting session to refine structure, comfort, and draping before final finishes." },
  { t: "Finishing Touches", d: "Hand-sewing internal linings, finishing edges, and final hand-steaming in our studio." },
  { t: "Celebratory Delivery", d: "Beautifully wrapped and hand-delivered, carrying the warmth and blessings of our family house." },
];

const WHY_ITEMS = [
  {
    title: "Personalized Attention",
    description: "Every design starts with an unhurried conversation—mapping your personal story, celebration theme, and fit preferences.",
  },
  {
    title: "Artisan Craftsmanship",
    description: "We work closely with master embroiderers, detailing each silhouette slowly with hand-needlework and zari threads.",
  },
  {
    title: "The Bridal Chapter",
    description: "From custom raw silk lehengas to elegant tailored blouses, we have guided hundreds of families through their wedding fittings.",
  },
  {
    title: "Postural Fit Trials",
    description: "We conduct one-on-one custom fittings to ensure the garment sits comfortably like a second skin, supporting your natural posture.",
  },
  {
    title: "Trust & Care",
    description: "As a family-led studio, we treat your milestones as our own. We guarantee complete attention to detail from the lining to the final button.",
  },
];

export default function AboutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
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
        <Text style={styles.headerTitle}>OUR HERITAGE</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Story Intro */}
        <View style={styles.introContainer}>
          <Text style={styles.eyebrow}>OUR HERITAGE</Text>
          <Text style={styles.introTitle}>An unhurried story of family and craft.</Text>
          
          <Image 
            source={require('../../assets/images/about-founder.jpg')} 
            style={[styles.founderImg, SHADOWS.darkSoft]}
            resizeMode="cover"
          />

          <View style={styles.storyBox}>
            <Text style={styles.storyText}>
              Sanjh was born long before it had a name. For years, in our family home, my mother, aunt, and sister spent their afternoons designing—patiently crafting bridal silhouettes, tailored suits, and custom occasion wear for the women in our community.
            </Text>
            <Text style={styles.storyText}>
              What started as pure passion slowly traveled beyond our neighborhood district. Families came to us through trust and personal recommendation. Every drape carried patience and care; nothing was ever made to be rushed.
            </Text>
            <Text style={styles.storyText}>
              Watching them translate dreams into raw silk, I realized their craft carried a quiet devotion that deserved to be shared. My name is Ram, and I started Sanjh to carry their legacy forward—not as a busy retail machine, but as a warm, welcoming space for women who appreciate unhurried fashion.
            </Text>
            <Text style={styles.storyText}>
              The name "Sanjh" reflects the soft evening glow—warm, elegant, and deeply personal. It is the same quiet grace we hope you feel every time you wear one of our designs.
            </Text>
          </View>

          <View style={styles.quoteBlock}>
            <Text style={styles.quoteText}>
              "Tailoring the quiet confidence of a woman who knows her own worth."
            </Text>
          </View>
        </View>

        {/* Philosophy Band */}
        <View style={styles.philosophyContainer}>
          <Text style={styles.sectionEyebrow}>OUR PHILOSOPHY</Text>
          <Text style={styles.philosophyQuote}>
            “We believe that every design is a conversation. Fashion is not just the attire you drape—it is a quiet reflection of your grace. We don’t just stitch fabric; we craft the feeling of being truly seen.”
          </Text>

          <View style={styles.philosophyGrid}>
            <View style={styles.philosophyCol}>
              <View style={styles.bulletTitleRow}>
                <Text style={styles.colDiamond}>◆</Text>
                <Text style={styles.colTitle}>What Motivates Us</Text>
              </View>
              <Text style={styles.colText}>
                We are guided by the confidence a woman feels when an outfit is built entirely around her posture and story. Seeing someone stand tall, comfortable, and elegant in their custom fitting is our greatest reward.
              </Text>
            </View>

            <View style={styles.philosophyCol}>
              <View style={styles.bulletTitleRow}>
                <Text style={styles.colDiamond}>◆</Text>
                <Text style={styles.colTitle}>Our Intention</Text>
              </View>
              <Text style={styles.colText}>
                Sanjh is built on lifelong relationships. When you choose us, you wear a story of patience, artisan hours, and the care of a mother-founded studio. We want our designs to feel like trusted companions for your milestones.
              </Text>
            </View>
          </View>
        </View>

        {/* Vision & Mission Cards */}
        <View style={styles.visionMissionContainer}>
          <View style={styles.visionCard}>
            <View style={styles.bulletTitleRow}>
              <Text style={styles.colDiamond}>◆</Text>
              <Text style={styles.visionEyebrow}>OUR VISION</Text>
            </View>
            <Text style={styles.visionTitle}>To sustain the quiet elegance of traditional handloom & embroidery in modern celebrations.</Text>
            <Text style={styles.visionText}>
              We believe in a future where slow design is celebrated. By pairing traditional hand-needlework with contemporary cuts, we design garments that are meant to be cherished, kept, and eventually passed down as family treasures.
            </Text>
          </View>

          <View style={styles.visionCard}>
            <View style={styles.bulletTitleRow}>
              <Text style={styles.colDiamond}>◆</Text>
              <Text style={styles.visionEyebrow}>OUR MISSION</Text>
            </View>
            <Text style={styles.visionTitle}>To design custom wear that honors both the woman wearing it and the artisan crafting it.</Text>
            <Text style={styles.visionText}>
              We connect families directly with regional karigars, ensuring fair livelihood support while preserving traditional craftsmanship. Every made-to-measure piece is crafted slowly to ensure you feel completely comfortable and yourself.
            </Text>
          </View>
        </View>

        {/* 8-Step Ritual List */}
        <View style={styles.ritualSection}>
          <Text style={styles.sectionEyebrow}>THE ATELIER METHOD</Text>
          <Text style={styles.ritualSectionTitle}>An eight-step ritual.</Text>
          <Text style={styles.ritualSectionDesc}>
            From first style conversations to final delivery, we map out a collaborative journey designed slowly around your celebratory timeline.
          </Text>

          <View style={styles.ritualGrid}>
            {STEPS.map((s, idx) => (
              <View key={idx} style={[styles.ritualCard, SHADOWS.darkSoft]}>
                <View style={styles.ritualCardHeader}>
                  <Text style={styles.ritualNumber}>{String(idx + 1).padStart(2, '0')}</Text>
                  <Text style={styles.ritualCardTitle}>{s.t}</Text>
                </View>
                <Text style={styles.ritualCardDesc}>{s.d}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Why Choose Sanjh Accordion */}
        <View style={styles.whySection}>
          <Text style={styles.whyEyebrow}>WHY CHOOSE SANJH BOUTIQUE</Text>
          <Text style={styles.whyTitle}>The boutique difference.</Text>

          <View style={styles.accordionContainer}>
            {WHY_ITEMS.map((item, idx) => {
              const isOpen = expandedIndex === idx;
              return (
                <View key={idx} style={styles.accordionItem}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => toggleExpand(idx)}
                    style={styles.accordionHeader}
                  >
                    <View style={styles.accordionTitleRow}>
                      <Text style={styles.accordionDiamond}>◆</Text>
                      <Text style={styles.accordionTitle}>{item.title}</Text>
                    </View>
                    <ChevronDown
                      size={14}
                      color={COLORS.gold}
                      style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}
                    />
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={styles.accordionBody}>
                      <Text style={styles.accordionDesc}>{item.description}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          <LuxuryButton
            title="Book Studio Consultation"
            variant="solid"
            onPress={() => router.push('/contact')}
            style={styles.bookBtn}
          />
        </View>

        {/* Bottom Image Strip */}
        <View style={styles.imageStrip}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stripScroll}>
            <Image source={require('../../assets/images/cat-bridal.jpg')} style={styles.stripImage} />
            <Image source={require('../../assets/images/craft-hands.jpg')} style={styles.stripImage} />
            <Image source={require('../../assets/images/about-founder.jpg')} style={styles.stripImage} />
          </ScrollView>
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
    padding: SPACING.xl,
    alignItems: 'center',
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
    marginBottom: SPACING.xl,
  },
  founderImg: {
    width: '100%',
    height: 320,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    marginBottom: SPACING.xl,
  },
  storyBox: {
    gap: SPACING.md,
  },
  storyText: {
    fontSize: 12.5,
    lineHeight: 19,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  quoteBlock: {
    marginTop: SPACING.xl,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    paddingVertical: SPACING.lg,
    width: '100%',
  },
  quoteText: {
    fontStyle: 'italic',
    fontSize: 14.5,
    color: COLORS.gold,
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '500',
  },
  philosophyContainer: {
    backgroundColor: COLORS.champagne,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: COLORS.border,
  },
  sectionEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  philosophyQuote: {
    fontStyle: 'italic',
    fontSize: 14,
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '400',
    marginBottom: SPACING.xxl,
  },
  philosophyGrid: {
    gap: SPACING.xl,
  },
  philosophyCol: {
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(197, 160, 89, 0.3)',
    paddingTop: SPACING.md,
  },
  bulletTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  colDiamond: {
    fontSize: 10,
    color: COLORS.gold,
    marginRight: 6,
  },
  colTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  colText: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  visionMissionContainer: {
    padding: SPACING.xl,
    gap: SPACING.xl,
  },
  visionCard: {
    borderLeftWidth: 2,
    borderLeftColor: 'rgba(197, 160, 89, 0.3)',
    paddingLeft: SPACING.md,
  },
  visionEyebrow: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  visionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
    lineHeight: 18,
    marginBottom: 6,
  },
  visionText: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  ritualSection: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: COLORS.border,
  },
  ritualSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    marginBottom: 4,
  },
  ritualSectionDesc: {
    fontSize: 11.5,
    lineHeight: 17,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  ritualGrid: {
    gap: SPACING.md,
  },
  ritualCard: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    padding: SPACING.lg,
  },
  ritualCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ritualNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.gold,
    marginRight: SPACING.md,
  },
  ritualCardTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  ritualCardDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  whySection: {
    paddingVertical: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  whyEyebrow: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 4,
  },
  whyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  accordionContainer: {
    gap: SPACING.md,
    marginBottom: SPACING.xxl,
  },
  accordionItem: {
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(31, 27, 26, 0.12)',
    paddingBottom: SPACING.md,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  accordionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accordionDiamond: {
    fontSize: 9,
    color: COLORS.gold,
    marginRight: SPACING.md,
  },
  accordionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  accordionBody: {
    paddingLeft: 22,
    marginTop: 6,
  },
  accordionDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  bookBtn: {
    width: '100%',
  },
  imageStrip: {
    marginTop: SPACING.xl,
  },
  stripScroll: {
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },
  stripImage: {
    width: 140,
    height: 180,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
});
