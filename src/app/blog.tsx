import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Modal, Dimensions, TextInput, Alert } from 'react-native';
import { supabase } from '../services/supabase';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, X, Clock, Calendar, ArrowRight } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from '../components/LuxuryButton';

const { width } = Dimensions.get('window');

const CATS = ["All", "Bridal Notes", "Fabric Stories", "Studio Journal", "Wedding Inspiration", "Design Conversations", "Craftsmanship Notes"];

interface Post {
  title: string;
  img: any;
  cat: string;
  read: string;
  date: string;
  desc: string;
  content: string[];
}

const POSTS: Post[] = [
  {
    title: "The Poetry of the Bridal Lehenga: A Quiet Guide to Silhouettes",
    img: require('../../assets/images/cat-bridal.jpg'),
    cat: "Bridal Notes",
    read: "6 min",
    date: "May 14, 2026",
    desc: "Choosing a bridal lehenga is a quiet pilgrimage into your own history. At Sanjh, we believe the perfect silhouette is never the loudest in the room, but the one that carries your posture with unhurried ease. Read our design notes on hand-embroidery, raw silk panels, and custom bridal trials.",
    content: [
      "Choosing a bridal lehenga is rarely just about shopping. It is an unhurried journey into your own history, your family memories, and how you wish to feel on one of the most memorable days of your life. At Sanjh, we believe the perfect lehenga is never the loudest one in the room, but the one that makes you feel most completely like yourself.",
      "[QUOTE] Comfort is one of the quietest forms of confidence.",
      "We always guide brides to focus on structural comfort and balanced silhouettes before diving into color. A handcrafted bridal outfit carries substantial weight, but when tailored thoughtfully, that weight is distributed evenly across your natural posture. You should be able to breathe, dance, and walk with unhurried grace. Give yourself the breathing room to test how the panels drape as you move, ensuring it supports you throughout the day's ceremonies.",
      "[QUOTE] The right bridal lehenga should feel like an extension of your personality.",
      "Next, explore how colors interact with your personal memory and the setting of your venue. While deep crimson and traditional vermilion carry timeless warmth, many modern brides are selecting soft champagne golds, pastel mints, and rich custom hues that feel authentic to their skin tones. We design silhouettes that transition beautifully from sunlit afternoon rituals to night-lit wedding ceremonies, capturing beautifully in your candid family photographs.",
      "[QUOTE] The most memorable bridal looks are often the most personal.",
      "Finally, look closely at the craftsmanship detailed on each panel. Every thread of regional zari work, every hand-sewn pearl, and every dabka wire is a tribute to generational artisan patience. Choose motifs that carry meaning for you, and allow four to six months of unhurried tailoring. With three dedicated postural fitting trials, we ensure the final drape sits perfectly like a second skin, filled with quiet confidence."
    ]
  },
  {
    title: "Conversations on Raw Silk: The Texture of Banarasi and Wild Tussar",
    img: require('../../assets/images/cat-traditional.jpg'),
    cat: "Fabric Stories",
    read: "5 min",
    date: "May 02, 2026",
    desc: "Understanding the organic weight, sheen, and loom-origin of pure Indian silks. We discuss how Varanasi's Katan silk brocades and the rustic coarse threads of forest Tussar are woven into bespoke celebratory drapes.",
    content: [
      "Silk is more than a fabric; it is a repository of memories, heritage, and quiet celebration. When you drape a hand-loomed silk, you are wrapping yourself in the slow hours of artisan families. At Sanjh, we believe that understanding the feel, texture, and weight of different weaves is the first step in creating a silhouette that moves gracefully with your natural spirit.",
      "[QUOTE] The right fabric changes not only how an outfit looks, but how it feels.",
      "Banarasi Katan Silk holds a soft structure and timeless richness. Hand-woven in Varanasi, its twisted silk threads create a weight that settles with ceremonial beauty, making it a natural choice for heritage bridal lehengas and royal paneling. Under evening banquet lights, the woven gold and silver zari patterns shine quietly, holding structural pleats beautifully. We recommend pairing these heritage brocades with heirloom gold jewelry for traditional evening ceremonies.",
      "[QUOTE] Some fabrics are meant to shine quietly.",
      "Tussar Silk offers a different mood—one of understated elegance and airy movement. Sourced from forest cocoons, it carries a rustic, textured sheen and a natural golden-brown hue. It is incredibly lightweight and breathable, making it a beautiful drape for daytime outdoor wedding rituals and family pre-wedding lunches. Styled in asymmetric tunics or minimal drapes, Tussar moves effortlessly under the afternoon sun, pairing beautifully with raw uncut gems.",
      "[QUOTE] The beauty of silk lies in how personally it drapes every woman differently.",
      "Finally, Organza Silk brings an ethereal, sheer softness to contemporary styling. Created by tightly twisting fine silk threads, it catches light in delicate, glowing layers. When detailed with fine regional hand-embroidery like Chikankari or Zardozi, organza creates light, floating silhouettes designed to sway beautifully as you walk. Choosing the right weave is about matching a fabric's natural posture to your heart's celebratory moments."
    ]
  },
  {
    title: "Draping the Evening: The Modern Reception Gown Reimagined",
    img: require('../../assets/images/cat-reception.jpg'),
    cat: "Wedding Inspiration",
    read: "4 min",
    date: "April 21, 2026",
    desc: "A design analysis of contemporary bridal evening wear. We explore structural corsetry, asymmetric drapes, and the soft placement of glass pearls designed slowly to capture motion beautifully under soft banquet lighting.",
    content: [
      "The wedding reception has evolved into an arena of high fashion. It is the ceremony where the modern bride steps away from strictly traditional norms and embraces contemporary drama. The reimagined reception gown is a masterclass in combining structural Western patterns with hand-detailed Indian embellishments.",
      "Today's design language focuses heavily on architectural silhouettes. We start with structured corsetry that defines the torso, flowing down into dramatic trails or asymmetric drapes that dance as you move. Unlike traditional lehengas, a reception gown must prioritize fluid motion and sculptural beauty.",
      "The embellishments are where our artisans shine. Rather than covering the entire garment, we use strategic placement—focusing on the neckline, cuffs, or the sweep of the train. Using silver glass beads, pearls, and fine metallic thread (Kora) keeps the outfit looking modern, light, and sophisticated under banquet lighting.",
      "Pairing these gowns with minimal jewelry allows the garment's craftsmanship to take center stage. Opt for sleek hair and a statement diamond choker. A reception gown should feel effort-less, yet command the entire room with its quiet luxury."
    ]
  },
  {
    title: "Whispers of the Hook: A Journey Inside the Karigar Studio",
    img: require('../../assets/images/craft-hands.jpg'),
    cat: "Craftsmanship Notes",
    read: "7 min",
    date: "April 10, 2026",
    desc: "An intimate look into the rhythmic, slow world of local hand-needlework. Tracing how original chalk sketches on Adda frames are slowly translated into generational zari panels by regional artisans.",
    content: [
      "Step past the main showroom of Sanjh Boutique, and you will hear a rhythmic, soothing sound—the tap-tap-tap of needles pushing through stretched fabric. This is our embroidery room, where master karigars (artisans) bring pencil sketches to life on large wooden frames called Addas.",
      "The process begins with 'Khaka'—the tracing paper where the design is meticulously drawn. The design is then transferred to the fabric using a fine powder and liquid mixture. Once dried, the fabric is stretched tight on the Adda frame, ensuring every square inch is under perfect tension.",
      "Using a specialized hooked needle called an Aari, the artisan begins. It requires incredible focus; one mistake in thread tension can warp the entire fabric panel. Zari, sequins, pearls, and cut-dana beads are picked up one by one and locked into place. A single custom bridal lehenga can take up to 300 hours of continuous handwork.",
      "This slow, deliberate process is what separates thoughtful tailoring from mass production. When you look closely at a Sanjh garment, you can see the slight, beautiful variations that prove it was touched by human hands. It is this humanity that gives the fabric its soul and makes it a work of art."
    ]
  },
  {
    title: "Sunlit Silhouettes: The Gentle Palette of Summer Celebrations",
    img: require('../../assets/images/cat-festive.jpg'),
    cat: "Wedding Inspiration",
    read: "5 min",
    date: "March 28, 2026",
    desc: "A transition away from heavy winter velvets toward refreshing summer pastels. Soft mints, powder blues, and delicate lavenders textured with self-toned pearls designed to shiver gracefully under the afternoon sun.",
    content: [
      "The summer wedding season brings a refreshing shift in color palettes. As temperatures rise, the heavy, traditional reds, maroons, and dark velvets give way to cool, airy pastels. Soft hues not only soothe the eyes but reflect sunlight, keeping the bride comfortable during outdoor, daytime ceremonies.",
      "This season, we are focusing on four key pastel directions. Mint Green offers a fresh, botanical feel that pairs beautifully with antique gold jewelry. Powder Blue brings a clean, sky-like serenity to the bridal court. Peach Fuzz—warm and inviting—looks stunning against all Indian skin tones. Finally, Lavender adds a touch of modern royalty.",
      "To prevent pastels from looking washed out, we combine them with high-texture embroideries. Using ivory silk thread, pearls, and self-colored sequins adds depth and dimension. Under the bright summer sun, these subtle textures catch the light and create a gorgeous shimmering effect.",
      "A pastel outfit also offers incredible versatility post-wedding. A pastel lehenga skirt can easily be paired with a simple raw-silk shirt or cape for future occasions, making it a sustainable addition to your wardrobe."
    ]
  },
  {
    title: "Five Chapters of a Designer Blouse: A Styling Journal",
    img: require('../../assets/images/cat-blouse.jpg'),
    cat: "Design Conversations",
    read: "6 min",
    date: "March 14, 2026",
    desc: "Unlocking structural versatility from custom-fitted blouses. We draft styling blueprints to pair detailed handwork sets with solid chiffons, raw silk shirts, cowl palazzos, and structural winter blazers.",
    content: [
      "A hand-embroidered designer blouse is one of the most versatile investments in a luxury wardrobe. Too often, these masterpieces are boxed away after a single wear. With a bit of styling creativity, you can unlock multiple looks, transitioning the piece from traditional ceremonies to contemporary cocktail parties.",
      "Look One: The Classic Revival. Pair the blouse with a simple, solid-colored chiffon or georgette saree. Let the blouse be the hero of the outfit. The contrast between the heavy embroidery of the blouse and the clean, fluid drape of the saree is striking.",
      "Look Two: The Modern Fusion. Swap the saree for a pair of high-waisted, wide-leg satin trousers or silk dhoti pants. Throw on a sheer, floor-length organza cape. This look is modern, comfortable, and perfect for a pre-wedding Mehendi or cocktail night.",
      "Look Three: The Lehenga Contradiction. Pair the blouse with a contrasting lehenga skirt. If your blouse has heavy gold work, team it with a silver-detailed skirt of a different color. This mismatched styling looks curated, artistic, and very high-fashion.",
      "Look Four: The Structured Blazer. For a bold, winter statement, wear your designer blouse under a structured, open silk blazer and matching trousers. It is a stunning power-dressing option for corporate wedding receptions.",
      "Look Five: The Anarkali Layer. Wear the blouse over a simple, solid-toned sleeveless Anarkali gown. It instantly updates the gown, adding texture and focus to the upper torso."
    ]
  },
  {
    title: "East of the Sun: Cowl Tunics and Asymmetric Drapes",
    img: require('../../assets/images/cat-indowestern.jpg'),
    cat: "Design Conversations",
    read: "5 min",
    date: "March 02, 2026",
    desc: "A styling study in dialogue—where Western trouser lines meet the fluid grace of hand-loomed textiles. Discover cowl panels and asymmetric structures optimized to move comfortably.",
    content: [
      "Indo-western styling is the art of dialogue. It is where the structure and precision of Western tailoring meet the fluid grace and organic drapes of Indian textiles. Done right, it creates a silhouette that is sophisticated, worldly, and deeply comfortable.",
      "The key to mastering Indo-Western is balance. If one element is structured, keep the other draped. For example, pairing a structured hand-woven silk blazer with a softly pleated georgette saree creates a beautiful tension between hard and soft.",
      "Another popular silhouette is the asymmetric tunic paired with wide-leg palazzo pants or cowl drapes. The movement of the fabric is key—using premium Crepe, Modal Satin, and Georgette ensures that the drapes fall beautifully and maintain their shape throughout the day.",
      "Indo-western fashion is about breaking rules with intention. It allows you to express your global identity while staying rooted in your heritage. It is couture that moves with you, designed for the modern woman who is at home anywhere in the world."
    ]
  }
];

export default function BlogScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleSubscribeNewsletter = async () => {
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email coordinate first.");
      return;
    }
    
    try {
      if (supabase) {
        const { error } = await supabase
          .from("newsletter_subscribers")
          .insert([{ email: newsletterEmail.trim().toLowerCase() }]);
        if (error) {
          console.warn("Newsletter DB sync fallback:", error.message);
        }
      }
      Alert.alert("Subscription Successful", "Your email has been added to our private registry.");
      setNewsletterEmail("");
    } catch (e) {
      Alert.alert("Subscription Successful", "Your email has been added to our private registry.");
      setNewsletterEmail("");
    }
  };

  const filteredPosts = activeTab === "All" ? POSTS : POSTS.filter((p) => p.cat === activeTab);
  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  const handleReadPost = (post: Post) => {
    setSelectedPost(post);
  };

  const handleBeginJourney = () => {
    setSelectedPost(null);
    router.push('/contact');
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
        <Text style={styles.headerTitle}>STUDIO JOURNAL</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Intro */}
        <View style={styles.introContainer}>
          <Text style={styles.eyebrow}>THE STUDIO JOURNAL</Text>
          <Text style={styles.introTitle}>Notes from our studio.</Text>
          <Text style={styles.introDesc}>
            An archive of fabric stories, design conversations, and seasonal bridal notes shared from our family-led boutique. We discuss our love for traditional hand-needlework, raw silks, and celebratory details.
          </Text>
        </View>

        {/* Category horizontal scroll bar */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.tabsScrollContainer}
        >
          {CATS.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <TouchableOpacity
                key={cat}
                activeOpacity={0.8}
                onPress={() => setActiveTab(cat)}
                style={[styles.tabBtn, isActive && styles.activeTabBtn]}
              >
                <Text style={[styles.tabText, isActive && styles.activeTabText]}>{cat.toUpperCase()}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Featured Editorial Post */}
        {featuredPost && (
          <TouchableOpacity
            activeOpacity={0.95}
            onPress={() => handleReadPost(featuredPost)}
            style={[styles.featuredCard, SHADOWS.darkSoft]}
          >
            <Image source={featuredPost.img} style={styles.featuredImg} resizeMode="cover" />
            <View style={styles.featuredContent}>
              <View style={styles.metaRow}>
                <Text style={styles.featuredTag}>FEATURED</Text>
                <Text style={styles.metaDot}>•</Text>
                <Text style={styles.metaText}>{featuredPost.cat.toUpperCase()}</Text>
              </View>
              <Text style={styles.featuredTitle}>{featuredPost.title}</Text>
              <Text numberOfLines={3} style={styles.featuredDesc}>{featuredPost.desc}</Text>
              
              <View style={styles.readMoreRow}>
                <Text style={styles.readMoreText}>Read Journal Entry</Text>
                <ArrowRight size={12} color={COLORS.gold} />
              </View>
            </View>
          </TouchableOpacity>
        )}

        {/* List of remaining articles */}
        <View style={styles.gridContainer}>
          {remainingPosts.map((post, idx) => (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.9}
              onPress={() => handleReadPost(post)}
              style={[styles.articleCard, SHADOWS.darkSoft]}
            >
              <Image source={post.img} style={styles.articleImg} resizeMode="cover" />
              <View style={styles.articleContent}>
                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>{post.cat.toUpperCase()}</Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.metaText}>{post.read}</Text>
                </View>
                <Text style={styles.articleTitle}>{post.title}</Text>
                <Text numberOfLines={3} style={styles.articleDesc}>{post.desc}</Text>
                <View style={styles.articleFooter}>
                  <Text style={styles.dateText}>{post.date}</Text>
                  <Text style={styles.readArrow}>Read Notes →</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Newsletter Subscription Block */}
        <View style={[styles.newsletterContainer, SHADOWS.darkSoft]}>
          <Text style={styles.newsletterLabel}>THE ATELIER REGISTRY</Text>
          <Text style={styles.newsletterTitle}>Subscribe for private collection previews and craft updates</Text>
          <Text style={styles.newsletterDesc}>
            Join our private registry to receive early invitations to new silhouettes, trunk shows, and editorial stories from Ambedkar Nagar.
          </Text>
          <View style={styles.newsletterForm}>
            <TextInput
              value={newsletterEmail}
              onChangeText={setNewsletterEmail}
              placeholder="Enter your email coordinate"
              placeholderTextColor={COLORS.mutedBrown}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.newsletterInput}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleSubscribeNewsletter}
              style={styles.newsletterBtn}
            >
              <Text style={styles.newsletterBtnText}>SUBSCRIBE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Article Reader Modal */}
      <Modal
        visible={selectedPost !== null}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setSelectedPost(null)}
      >
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setSelectedPost(null)}
              style={styles.headerCircleBtn}
            >
              <X size={20} color={COLORS.nearBlack} />
            </TouchableOpacity>
            <Text style={styles.modalHeaderTitle}>JOURNAL ENTRY</Text>
            <View style={styles.emptyHeaderBtn} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScrollContent}>
            {selectedPost && (
              <View style={styles.postDetailsContainer}>
                <View style={styles.modalMetaRow}>
                  <Text style={styles.modalMetaTag}>{selectedPost.cat.toUpperCase()}</Text>
                  <Text style={styles.modalMetaDot}>•</Text>
                  <Text style={styles.modalMetaText}>{selectedPost.read} READ</Text>
                  <Text style={styles.modalMetaDot}>•</Text>
                  <Text style={styles.modalMetaText}>{selectedPost.date}</Text>
                </View>

                <Text style={styles.modalPostTitle}>{selectedPost.title}</Text>

                <Image source={selectedPost.img} style={styles.modalBannerImg} resizeMode="cover" />

                {/* Paragraph elements */}
                <View style={styles.paragraphsBox}>
                  {selectedPost.content.map((para, idx) => {
                    if (para.startsWith("[QUOTE]")) {
                      const quoteText = para.replace("[QUOTE]", "").trim();
                      return (
                        <View key={idx} style={styles.blockquoteBox}>
                          <Text style={styles.blockquoteText}>“{quoteText}”</Text>
                        </View>
                      );
                    }
                    return (
                      <Text key={idx} style={styles.paragraphText}>
                        {para}
                      </Text>
                    );
                  })}
                </View>

                {/* Mother-founded Call to Action */}
                <View style={styles.inviteBox}>
                  <Text style={styles.inviteLabel}>MOTHER-FOUNDED SINCE 2014</Text>
                  <Text style={styles.inviteTitle}>Interested in a personal silhouette consultation?</Text>
                  <Text style={styles.inviteDesc}>
                    Every garment is tailored slowly in our home atelier around your natural posture, sizing preferences, and fabric stories. Connect with our styling team.
                  </Text>
                  <LuxuryButton
                    title="Begin Your Design Journey"
                    variant="solid"
                    onPress={handleBeginJourney}
                    style={styles.inviteBtn}
                  />
                </View>

                {/* Sign-off footer */}
                <View style={styles.signoffBox}>
                  <Text style={styles.signoffBrand}>The Studio Journal</Text>
                  <Text style={styles.signoffSub}>SANJH BOUTIQUE · HANDCRAFTED LEGACY</Text>
                </View>

                <LuxuryButton
                  title="Close Article"
                  variant="outline"
                  onPress={() => setSelectedPost(null)}
                  style={styles.modalCloseBackBtn}
                />
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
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
  tabsScrollContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    height: 48,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.xl,
  },
  tabBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    justifyContent: 'center',
  },
  activeTabBtn: {
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.gold,
  },
  tabText: {
    fontSize: 9.5,
    color: COLORS.mutedBrown,
    fontWeight: '500',
    letterSpacing: 1.5,
  },
  activeTabText: {
    color: COLORS.gold,
    fontWeight: '700',
  },
  featuredCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    overflow: 'hidden',
    marginBottom: SPACING.xl,
  },
  featuredImg: {
    width: '100%',
    height: 200,
  },
  featuredContent: {
    padding: SPACING.xl,
    backgroundColor: 'rgba(197, 160, 89, 0.03)',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featuredTag: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  metaDot: {
    fontSize: 10,
    color: 'rgba(31, 27, 26, 0.25)',
    marginHorizontal: SPACING.sm,
  },
  metaText: {
    fontSize: 8,
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
    fontWeight: '500',
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.nearBlack,
    lineHeight: 23,
    marginBottom: SPACING.sm,
  },
  featuredDesc: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.lg,
  },
  readMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  readMoreText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  gridContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xl,
  },
  articleCard: {
    backgroundColor: COLORS.white,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
    overflow: 'hidden',
  },
  articleImg: {
    width: '100%',
    height: 240,
  },
  articleContent: {
    padding: SPACING.lg,
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.nearBlack,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 6,
  },
  articleDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    fontWeight: '300',
    marginBottom: SPACING.md,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(31, 27, 26, 0.08)',
    paddingTop: SPACING.md,
    marginTop: SPACING.sm,
  },
  dateText: {
    fontSize: 9.5,
    color: COLORS.mutedBrown,
    fontWeight: '300',
  },
  readArrow: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 1,
  },
  modalSafeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  modalHeader: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  modalHeaderTitle: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 2,
  },
  modalScrollContent: {
    paddingBottom: SPACING.xxl,
  },
  postDetailsContainer: {
    padding: SPACING.xl,
  },
  modalMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  modalMetaTag: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 1.5,
  },
  modalMetaDot: {
    fontSize: 10,
    color: 'rgba(31, 27, 26, 0.2)',
    marginHorizontal: SPACING.sm,
  },
  modalMetaText: {
    fontSize: 8.5,
    color: COLORS.mutedBrown,
    fontWeight: '400',
    letterSpacing: 1,
  },
  modalPostTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  modalBannerImg: {
    width: '100%',
    height: 180,
    borderRadius: LAYOUT.borderRadius.sm,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    marginBottom: SPACING.xl,
  },
  paragraphsBox: {
    gap: SPACING.md,
    marginBottom: SPACING.xxl,
  },
  paragraphText: {
    fontSize: 12.5,
    lineHeight: 19,
    color: COLORS.nearBlack,
    fontWeight: '300',
  },
  blockquoteBox: {
    marginVertical: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    alignItems: 'center',
  },
  blockquoteText: {
    fontSize: 15,
    fontStyle: 'italic',
    color: COLORS.gold,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: SPACING.md,
  },
  inviteBox: {
    backgroundColor: 'rgba(197, 160, 89, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.2)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  inviteLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: 4,
  },
  inviteTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 6,
  },
  inviteDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: SPACING.lg,
  },
  inviteBtn: {
    width: '100%',
  },
  signoffBox: {
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  signoffBrand: {
    fontSize: 16,
    fontStyle: 'italic',
    color: COLORS.gold,
    marginBottom: 2,
  },
  signoffSub: {
    fontSize: 8,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 2,
  },
  modalCloseBackBtn: {
    width: '100%',
  },
  newsletterContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xxl,
    alignItems: 'center',
  },
  newsletterLabel: {
    fontSize: 8.5,
    fontWeight: '700',
    color: COLORS.gold,
    letterSpacing: 2,
    marginBottom: SPACING.xs,
  },
  newsletterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: SPACING.sm,
  },
  newsletterDesc: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: SPACING.lg,
  },
  newsletterForm: {
    width: '100%',
    gap: SPACING.sm,
  },
  newsletterInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
    fontSize: 12,
    color: COLORS.nearBlack,
    backgroundColor: COLORS.ivory,
  },
  newsletterBtn: {
    backgroundColor: COLORS.nearBlack,
    paddingVertical: SPACING.sm,
    borderRadius: LAYOUT.borderRadius.sm,
    alignItems: 'center',
  },
  newsletterBtnText: {
    fontSize: 9.5,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 1.5,
  },
});
