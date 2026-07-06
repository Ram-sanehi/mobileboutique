import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Pressable } from 'react-native';
import { COLORS, SPACING, LAYOUT } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withDelay,
  Easing,
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LuxuryButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'solid' | 'outline' | 'gold';
  loading?: boolean;
  disabled?: boolean;
  style?: any;
  textStyle?: any;
}

export default function LuxuryButton({
  title,
  onPress,
  variant = 'solid',
  loading = false,
  disabled = false,
  style,
  textStyle,
}: LuxuryButtonProps) {
  const isSolid = variant === 'solid';
  const isOutline = variant === 'outline';
  const isGold = variant === 'gold';

  // Shared Values
  const scale = useSharedValue(1);
  const shimmerX = useSharedValue(-250);

  useEffect(() => {
    // Elegant looping shimmer sweep
    shimmerX.value = withRepeat(
      withDelay(
        2200,
        withTiming(250, {
          duration: 1400,
          easing: Easing.bezier(0.25, 1, 0.5, 1),
        })
      ),
      -1,
      false
    );
  }, []);

  const handlePressIn = () => {
    scale.value = withTiming(0.96, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 150 });
  };

  // Animated Styles
  const buttonAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const shimmerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: shimmerX.value }],
    };
  });

  const buttonStyle = [
    styles.baseButton,
    isSolid && styles.solidButton,
    isOutline && styles.outlineButton,
    isGold && styles.goldButton,
    disabled && styles.disabledButton,
    style,
  ];

  const labelStyle = [
    styles.baseText,
    isSolid && styles.solidText,
    isOutline && styles.outlineText,
    isGold && styles.goldText,
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[buttonStyle, buttonAnimatedStyle]}
    >
      {isSolid && <View style={styles.solidDoubleBorder} />}
      
      {/* Premium Shimmer Sweep Layer */}
      {!disabled && !loading && (
        <Animated.View style={[styles.shimmerContainer, shimmerAnimatedStyle]} pointerEvents="none">
          <LinearGradient
            colors={[
              'transparent',
              isSolid ? 'rgba(255, 255, 255, 0.08)' : 'rgba(197, 160, 89, 0.08)',
              isSolid ? 'rgba(255, 255, 255, 0.22)' : 'rgba(197, 160, 89, 0.22)',
              isSolid ? 'rgba(255, 255, 255, 0.08)' : 'rgba(197, 160, 89, 0.08)',
              'transparent',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFillObject}
          />
        </Animated.View>
      )}

      {loading ? (
        <ActivityIndicator color={isOutline ? COLORS.gold : COLORS.white} size="small" />
      ) : (
        <Text style={labelStyle}>{title.toUpperCase()}</Text>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  baseButton: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    borderRadius: LAYOUT.borderRadius.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  solidButton: {
    backgroundColor: COLORS.nearBlack,
    borderWidth: 1,
    borderColor: COLORS.nearBlack,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.gold,
  },
  goldButton: {
    backgroundColor: COLORS.gold,
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  disabledButton: {
    backgroundColor: COLORS.champagne,
    borderColor: COLORS.border,
  },
  baseText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },
  solidText: {
    color: COLORS.ivory,
  },
  outlineText: {
    color: COLORS.nearBlack,
  },
  goldText: {
    color: COLORS.nearBlack,
  },
  disabledText: {
    color: COLORS.mutedBrown,
  },
  solidDoubleBorder: {
    position: 'absolute',
    top: 3,
    left: 3,
    right: 3,
    bottom: 3,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.45)', // soft gold
    borderRadius: LAYOUT.borderRadius.sm - 2,
    zIndex: 2,
  },
  shimmerContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 250,
  },
});
