import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { Star, Camera, ChevronDown, ThumbsUp, Check } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../services/supabase';
import { useStore } from '../context/store';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../constants/theme';
import LuxuryButton from './LuxuryButton';
import LuxuryInput from './LuxuryInput';

interface ReviewItem {
  id: string;
  user_id?: string;
  product_id: number;
  rating: number;
  title: string;
  body: string;
  occasion: string;
  photos: string[];
  helpful_count: number;
  verified_purchase: boolean;
  name: string;
  created_at: string;
}

interface ProductReviewsProps {
  productId: number;
}

const OCCASIONS = ["Wedding", "Reception", "Festive", "Engagement", "Cocktail"];

const RATING_TEXTS: Record<number, string> = {
  1: "Disappointing",
  2: "Fair",
  3: "Good",
  4: "Great",
  5: "Excellent",
};

const INITIAL_REVIEWS: Record<number, Omit<ReviewItem, "id" | "created_at">[]> = {
  1: [
    {
      product_id: 1,
      rating: 5,
      title: "Absolute Masterpiece",
      body: "The embroidery is absolutely breathtaking. Every single pearl was stitched to perfection. I received endless compliments on my wedding day. Truly custom fit.",
      occasion: "Wedding",
      photos: [],
      helpful_count: 14,
      verified_purchase: true,
      name: "Meera Sen",
    },
    {
      product_id: 1,
      rating: 5,
      title: "Exquisite Craftsmanship",
      body: "A true masterpiece of craftsmanship. The fit was absolutely perfect after the third fitting trial. Worth every single rupee.",
      occasion: "Wedding",
      photos: [],
      helpful_count: 8,
      verified_purchase: true,
      name: "Pooja Malhotra",
    }
  ],
  2: [
    {
      product_id: 2,
      rating: 5,
      title: "Stunning Silhouette",
      body: "Loved the drape and modern silhouette. Very lightweight but looks incredibly royal under banquet lighting. Highly recommend.",
      occasion: "Reception",
      photos: [],
      helpful_count: 11,
      verified_purchase: true,
      name: "Rhea Kapoor",
    },
    {
      product_id: 2,
      rating: 4,
      title: "Luxurious Fabric",
      body: "The fabric feels exceptionally luxurious. Perfect fit and length. It shimmered beautifully throughout the evening.",
      occasion: "Reception",
      photos: [],
      helpful_count: 5,
      verified_purchase: true,
      name: "Aanya Verma",
    }
  ],
  3: [
    {
      product_id: 3,
      rating: 5,
      title: "Perfect Fitting",
      body: "Stunning handwork. Sizing was precise. Very versatile to pair with both sarees and lehengas. Excellent custom styling.",
      occasion: "Festive",
      photos: [],
      helpful_count: 9,
      verified_purchase: true,
      name: "Anjali Gupta",
    }
  ],
  4: [
    {
      product_id: 4,
      rating: 5,
      title: "Timeless Classic",
      body: "An absolute classic. The flare is dramatic yet elegant. Fabric quality is completely unmatched. Best bridal buy.",
      occasion: "Wedding",
      photos: [],
      helpful_count: 15,
      verified_purchase: true,
      name: "Hiroo Johar",
    }
  ],
  5: [
    {
      product_id: 5,
      rating: 4,
      title: "Modern & Chic",
      body: "Super chic and modern. Received so many compliments at the cocktail party. The drape of the cape is beautiful.",
      occasion: "Cocktail",
      photos: [],
      helpful_count: 6,
      verified_purchase: true,
      name: "Natasha D.",
    }
  ],
  6: [
    {
      product_id: 6,
      rating: 5,
      title: "Timeless Heritage Saree",
      body: "Classic heritage feel. The silk has a beautiful natural sheen that is hard to find in commercial stores. Comfort is great.",
      occasion: "Festive",
      photos: [],
      helpful_count: 12,
      verified_purchase: true,
      name: "Diya Roy",
    }
  ]
};

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const { user, triggerProtectedAction, orders } = useStore();
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Sorting & Filtering State
  const [sortBy, setSortBy] = useState<"recent" | "helpful" | "high" | "low">("recent");
  const [filterRating, setFilterRating] = useState<number | null>(null);

  // Write Review Form State
  const [formOpen, setFormOpen] = useState(false);
  const [formRating, setFormRating] = useState(0);
  const [formTitle, setFormTitle] = useState("");
  const [formBody, setFormBody] = useState("");
  const [formOccasion, setFormOccasion] = useState("Wedding");
  const [formName, setFormName] = useState(user?.name || "");
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  // Track voted reviews to prevent double voting
  const [votedIds, setVotedIds] = useState<string[]>([]);

  // Fetch reviews on load
  useEffect(() => {
    fetchReviews();
  }, [productId]);

  // Sync profile name on login
  useEffect(() => {
    if (user?.name) {
      setFormName(user.name);
    }
  }, [user]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      if (supabase) {
        const { data, error } = await supabase
          .from("product_reviews")
          .select("*")
          .eq("product_id", productId);

        if (error) throw error;

        if (data && data.length > 0) {
          setReviews(data);
        } else {
          // Initialize mock reviews if empty
          const defaults = INITIAL_REVIEWS[productId] || [];
          const formatted = defaults.map((r, index) => ({
            ...r,
            id: `mock-r-${index}`,
            created_at: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
          })) as ReviewItem[];
          setReviews(formatted);
        }
      } else {
        // AsyncStorage fallback
        const saved = await AsyncStorage.getItem(`sanjh_reviews_${productId}`);
        if (saved) {
          setReviews(JSON.parse(saved));
        } else {
          const defaults = INITIAL_REVIEWS[productId] || [];
          const formatted = defaults.map((r, index) => ({
            ...r,
            id: `mock-r-${index}`,
            created_at: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
          })) as ReviewItem[];
          await AsyncStorage.setItem(`sanjh_reviews_${productId}`, JSON.stringify(formatted));
          setReviews(formatted);
        }
      }
    } catch (e) {
      console.error(e);
      const defaults = INITIAL_REVIEWS[productId] || [];
      const formatted = defaults.map((r, index) => ({
        ...r,
        id: `mock-r-${index}`,
        created_at: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toISOString(),
      })) as ReviewItem[];
      setReviews(formatted);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = () => {
    // Simulated photo upload for mobile environment
    Alert.alert(
      "Simulate Photo Attachment",
      "Attach a mock photo for this review?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Attach Mock Photo", 
          onPress: () => {
            // Using a mock boutique photo placeholder
            setUploadedPhotos(prev => [...prev, "https://placehold.co/300x300/F3EFE9/8E827B?text=Fitting+Look"]);
          } 
        }
      ]
    );
  };

  const handleWriteReviewClick = () => {
    triggerProtectedAction(() => {
      setFormOpen(!formOpen);
    });
  };

  const handleSubmit = async () => {
    if (formRating === 0) {
      Alert.alert("Rating Required", "Please select a star rating.");
      return;
    }
    if (!formTitle.trim()) {
      Alert.alert("Title Required", "Please add a review title.");
      return;
    }
    if (!formBody.trim()) {
      Alert.alert("Body Required", "Please describe your fitting experience.");
      return;
    }

    setSubmitting(true);
    
    // Check order history for verified purchase status
    const verifiedPurchase = orders.some(o => 
      o.items.some(item => Number(item.productId) === Number(productId))
    );

    const newReviewData = {
      product_id: productId,
      rating: formRating,
      title: formTitle,
      body: formBody,
      occasion: formOccasion,
      photos: uploadedPhotos,
      helpful_count: 0,
      verified_purchase: verifiedPurchase,
      name: formName.trim() || user?.name || "Verified Customer",
    };

    try {
      if (supabase && user) {
        const { error } = await supabase
          .from("product_reviews")
          .insert([{
            ...newReviewData,
            user_id: user.id,
          }]);

        if (error) throw error;
        Alert.alert("Thank you", "Your review has been submitted successfully!");
        await fetchReviews();
      } else {
        // AsyncStorage fallback
        const newReview: ReviewItem = {
          id: `review-${Date.now()}`,
          user_id: user?.id || "local-user",
          created_at: new Date().toISOString(),
          ...newReviewData,
        };

        const updatedReviews = [newReview, ...reviews];
        await AsyncStorage.setItem(`sanjh_reviews_${productId}`, JSON.stringify(updatedReviews));
        setReviews(updatedReviews);
        Alert.alert("Thank you", "Your review has been submitted locally!");
      }

      // Reset Form State
      setFormOpen(false);
      setFormRating(0);
      setFormTitle("");
      setFormBody("");
      setFormOccasion("Wedding");
      setUploadedPhotos([]);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const handleHelpfulClick = async (reviewId: string) => {
    if (votedIds.includes(reviewId)) {
      Alert.alert("Already Voted", "You have already voted on this review.");
      return;
    }

    // Increment locally
    const updated = reviews.map((r) => {
      if (r.id === reviewId) {
        return { ...r, helpful_count: r.helpful_count + 1 };
      }
      return r;
    });
    setReviews(updated);
    setVotedIds((prev) => [...prev, reviewId]);

    // Save to server
    try {
      if (supabase && !reviewId.startsWith("mock-")) {
        const currentRev = reviews.find(r => r.id === reviewId);
        if (currentRev) {
          await supabase
            .from("product_reviews")
            .update({ helpful_count: currentRev.helpful_count + 1 })
            .eq("id", reviewId);
        }
      } else {
        await AsyncStorage.setItem(`sanjh_reviews_${productId}`, JSON.stringify(updated));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Helper calculations
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1)
    : "5.0";

  // Sorting & Filtering logic
  const filteredReviews = reviews
    .filter((r) => filterRating === null || r.rating === filterRating)
    .sort((a, b) => {
      if (sortBy === "recent") {
        return new Date(b.created_at || b.id).getTime() - new Date(a.created_at || a.id).getTime();
      }
      if (sortBy === "helpful") {
        return b.helpful_count - a.helpful_count;
      }
      if (sortBy === "high") {
        return b.rating - a.rating;
      }
      if (sortBy === "low") {
        return a.rating - b.rating;
      }
      return 0;
    });

  const renderStars = (rating: number, size = 11) => {
    return (
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((val) => (
          <Star
            key={val}
            size={size}
            color={val <= rating ? COLORS.gold : 'rgba(31, 27, 26, 0.15)'}
            fill={val <= rating ? COLORS.gold : 'transparent'}
            style={styles.miniStar}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionLabel}>CLIENT FITTING STORIES</Text>

      {/* Ratings Score Summary */}
      <View style={styles.summaryBox}>
        <View style={styles.scoreRow}>
          <Text style={styles.bigScore}>{averageRating}</Text>
          <Text style={styles.slashScore}>/ 5.0</Text>
        </View>
        <View style={styles.starsMetaCol}>
          {renderStars(Math.round(parseFloat(averageRating)), 15)}
          <Text style={styles.countText}>Based on {totalReviews} client reviews</Text>
        </View>
      </View>

      {/* Write a Review Button */}
      <LuxuryButton
        title={formOpen ? "Close Form" : "Share Fitting Experience"}
        variant="outline"
        onPress={handleWriteReviewClick}
        style={styles.toggleFormBtn}
      />

      {/* Write a Review Form */}
      {formOpen && (
        <View style={[styles.formContainer, SHADOWS.darkSoft]}>
          <Text style={styles.formTitle}>Draft Your Experience</Text>

          {/* Star selector */}
          <View style={styles.starSelectorContainer}>
            <Text style={styles.inputLabel}>YOUR RATING</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((val) => (
                <TouchableOpacity
                  key={val}
                  activeOpacity={0.7}
                  onPress={() => setFormRating(val)}
                  style={styles.starBtn}
                >
                  <Star
                    size={24}
                    color={val <= formRating ? COLORS.gold : 'rgba(31, 27, 26, 0.2)'}
                    fill={val <= formRating ? COLORS.gold : 'transparent'}
                  />
                </TouchableOpacity>
              ))}
              <Text style={styles.ratingTextLabel}>
                {RATING_TEXTS[formRating] || "Select stars"}
              </Text>
            </View>
          </View>

          <LuxuryInput
            label="Your Name"
            value={formName}
            onChangeText={setFormName}
            placeholder="e.g. Meera Sen"
          />

          <LuxuryInput
            label="Review Title"
            value={formTitle}
            onChangeText={setFormTitle}
            placeholder="Summarize your experience"
          />

          <View style={styles.selectOccasionBox}>
            <Text style={styles.inputLabel}>OCCASION WORN</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.occasionsScroll}>
              {OCCASIONS.map((occ) => {
                const isSelected = formOccasion === occ;
                return (
                  <TouchableOpacity
                    key={occ}
                    activeOpacity={0.8}
                    onPress={() => setFormOccasion(occ)}
                    style={[styles.occBtn, isSelected && styles.occBtnActive]}
                  >
                    <Text style={[styles.occText, isSelected && styles.occTextActive]}>
                      {occ.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.bodyInputBox}>
            <Text style={styles.inputLabel}>FITTING DETAILS</Text>
            <TextInput
              value={formBody}
              onChangeText={setFormBody}
              placeholder="Describe the fabric weight, measurement accuracy, structural comfort, and how the drape felt..."
              placeholderTextColor={COLORS.mutedBrown}
              multiline
              numberOfLines={4}
              style={styles.bodyInput}
            />
          </View>

          {/* Simulated Photo Uploader */}
          <View style={styles.photosBox}>
            <Text style={styles.inputLabel}>ATTACH PHOTOS</Text>
            <View style={styles.photosList}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handlePhotoUpload}
                style={styles.uploadBtn}
              >
                <Camera size={18} color={COLORS.mutedBrown} />
                <Text style={styles.uploadBtnSub}>ADD</Text>
              </TouchableOpacity>

              {uploadedPhotos.map((photo, i) => (
                <View key={i} style={styles.previewBox}>
                  <View style={styles.dummyPhoto} />
                  <TouchableOpacity
                    onPress={() => setUploadedPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                    style={styles.deletePhotoBtn}
                  >
                    <Text style={styles.deletePhotoText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {submitting ? (
            <ActivityIndicator color={COLORS.gold} style={styles.submittingIndicator} />
          ) : (
            <LuxuryButton
              title="Submit Fitting Review"
              variant="solid"
              onPress={handleSubmit}
              style={styles.submitReviewBtn}
            />
          )}
        </View>
      )}

      {/* Sorting & Filter controls */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilterRating(null)}
            style={[styles.filterPill, filterRating === null && styles.filterPillActive]}
          >
            <Text style={[styles.filterPillText, filterRating === null && styles.filterPillTextActive]}>
              ALL STORIES
            </Text>
          </TouchableOpacity>

          {[5, 4, 3, 2, 1].map((star) => {
            const isSelected = filterRating === star;
            return (
              <TouchableOpacity
                key={star}
                activeOpacity={0.8}
                onPress={() => setFilterRating(isSelected ? null : star)}
                style={[styles.filterPill, isSelected && styles.filterPillActive]}
              >
                <Text style={[styles.filterPillText, isSelected && styles.filterPillTextActive]}>
                  {star}★ ONLY
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sortByBox}>
          <Text style={styles.sortByLabel}>Sort by:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortsScroll}>
            {[
              { id: "recent", label: "RECENT" },
              { id: "helpful", label: "HELPFUL" },
              { id: "high", label: "HIGH RATING" }
            ].map((s) => {
              const isSelected = sortBy === s.id;
              return (
                <TouchableOpacity
                  key={s.id}
                  activeOpacity={0.8}
                  onPress={() => setSortBy(s.id as any)}
                  style={[styles.sortPill, isSelected && styles.sortPillActive]}
                >
                  <Text style={[styles.sortPillText, isSelected && styles.sortPillTextActive]}>
                    {s.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Review cards */}
      <View style={styles.reviewsList}>
        {loading ? (
          <ActivityIndicator color={COLORS.gold} style={styles.loader} />
        ) : filteredReviews.length === 0 ? (
          <View style={styles.emptyReviews}>
            <Text style={styles.emptyText}>Be the first to share your fitting story.</Text>
          </View>
        ) : (
          filteredReviews.map((rev) => {
            const avatarLetter = rev.name ? rev.name.charAt(0).toUpperCase() : "V";
            const dateStr = new Date(rev.created_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            });
            const hasVoted = votedIds.includes(rev.id);

            return (
              <View key={rev.id} style={styles.reviewCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.userInfoRow}>
                    <View style={styles.avatarCircle}>
                      <Text style={styles.avatarText}>{avatarLetter}</Text>
                    </View>
                    <View>
                      <View style={styles.nameBadgeRow}>
                        <Text style={styles.clientName}>{rev.name}</Text>
                        {rev.verified_purchase && (
                          <View style={styles.verifiedBadge}>
                            <Check size={8} color={COLORS.gold} />
                            <Text style={styles.verifiedText}>VERIFIED</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.metaLabel}>{dateStr}  •  Worn at: {rev.occasion}</Text>
                    </View>
                  </View>
                  {renderStars(rev.rating)}
                </View>

                <View style={styles.cardBody}>
                  <Text style={styles.reviewTitle}>{rev.title}</Text>
                  <Text style={styles.reviewBody}>{rev.body}</Text>
                  
                  {rev.photos && rev.photos.length > 0 && (
                    <View style={styles.reviewPhotosRow}>
                      {rev.photos.map((_, pIdx) => (
                        <View key={pIdx} style={styles.attachedPhotoPlaceholder} />
                      ))}
                    </View>
                  )}

                  {/* Helpful vote */}
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => handleHelpfulClick(rev.id)}
                    style={styles.helpfulBtn}
                  >
                    <ThumbsUp size={10} color={hasVoted ? COLORS.gold : COLORS.mutedBrown} />
                    <Text style={[styles.helpfulBtnText, hasVoted && styles.helpfulBtnTextActive]}>
                      Was this helpful? ({rev.helpful_count})
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  sectionLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.mutedBrown,
    letterSpacing: 2,
    marginBottom: SPACING.md,
  },
  summaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    gap: SPACING.lg,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  bigScore: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.nearBlack,
  },
  slashScore: {
    fontSize: 10,
    color: COLORS.mutedBrown,
    marginLeft: 2,
  },
  starsMetaCol: {
    justifyContent: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniStar: {
    marginRight: 2,
  },
  countText: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    marginTop: 4,
    fontWeight: '300',
  },
  toggleFormBtn: {
    width: '100%',
    marginBottom: SPACING.xl,
  },
  formContainer: {
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  formTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: SPACING.md,
  },
  starSelectorContainer: {
    marginBottom: SPACING.md,
  },
  inputLabel: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.gold,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  starBtn: {
    paddingRight: 8,
  },
  ratingTextLabel: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.gold,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  selectOccasionBox: {
    marginBottom: SPACING.md,
  },
  occasionsScroll: {
    gap: 8,
    paddingVertical: 4,
  },
  occBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  occBtnActive: {
    backgroundColor: COLORS.nearBlack,
    borderColor: COLORS.nearBlack,
  },
  occText: {
    fontSize: 9,
    fontWeight: '600',
    color: COLORS.mutedBrown,
  },
  occTextActive: {
    color: COLORS.white,
  },
  bodyInputBox: {
    marginBottom: SPACING.md,
  },
  bodyInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: LAYOUT.borderRadius.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: 12,
    color: COLORS.nearBlack,
    textAlignVertical: 'top',
    height: 80,
  },
  photosBox: {
    marginBottom: SPACING.xl,
  },
  photosList: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  uploadBtn: {
    width: 48,
    height: 48,
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.mutedBrown,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  uploadBtnSub: {
    fontSize: 7,
    fontWeight: '700',
    color: COLORS.mutedBrown,
    marginTop: 2,
  },
  previewBox: {
    width: 48,
    height: 48,
    position: 'relative',
  },
  dummyPhoto: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.border,
    borderRadius: 4,
  },
  deletePhotoBtn: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deletePhotoText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  submittingIndicator: {
    marginVertical: SPACING.md,
  },
  submitReviewBtn: {
    width: '100%',
  },
  filtersContainer: {
    marginBottom: SPACING.xl,
    gap: SPACING.md,
  },
  filtersScroll: {
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: 'rgba(197, 160, 89, 0.12)',
    borderColor: COLORS.gold,
  },
  filterPillText: {
    fontSize: 8.5,
    fontWeight: '500',
    color: COLORS.mutedBrown,
    letterSpacing: 1,
  },
  filterPillTextActive: {
    color: COLORS.gold,
    fontWeight: '700',
  },
  sortByBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sortByLabel: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    fontWeight: '500',
  },
  sortsScroll: {
    gap: 8,
  },
  sortPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  sortPillActive: {
    borderBottomColor: COLORS.gold,
  },
  sortPillText: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.mutedBrown,
  },
  sortPillTextActive: {
    color: COLORS.gold,
  },
  reviewsList: {
    gap: SPACING.xl,
  },
  loader: {
    marginVertical: SPACING.xl,
  },
  emptyReviews: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyText: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.mutedBrown,
  },
  reviewCard: {
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(197, 160, 89, 0.2)',
    paddingBottom: SPACING.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(197, 160, 89, 0.1)',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.gold,
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  clientName: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.nearBlack,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.35)',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 2,
    backgroundColor: 'rgba(197, 160, 89, 0.05)',
  },
  verifiedText: {
    fontSize: 6.5,
    fontWeight: '600',
    color: COLORS.gold,
  },
  metaLabel: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    marginTop: 2,
  },
  cardBody: {
    paddingLeft: 38,
  },
  reviewTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.nearBlack,
    marginBottom: 4,
  },
  reviewBody: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.nearBlack,
    fontWeight: '300',
  },
  reviewPhotosRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: SPACING.md,
  },
  attachedPhotoPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 4,
    backgroundColor: COLORS.champagne,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.15)',
  },
  helpfulBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: SPACING.md,
  },
  helpfulBtnText: {
    fontSize: 9,
    color: COLORS.mutedBrown,
    fontWeight: '500',
  },
  helpfulBtnTextActive: {
    color: COLORS.gold,
    fontWeight: '700',
  },
});
