import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { Home, ShoppingBag, ShoppingCart, MessageSquare, User } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_MARGIN = 16;
const TAB_BAR_WIDTH = SCREEN_WIDTH - (TAB_BAR_MARGIN * 2);
const TAB_WIDTH = (TAB_BAR_WIDTH - 8) / 5;

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withTiming(state.index * TAB_WIDTH, {
      duration: 350,
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
  }, [state.index]);

  const animatedIndicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={styles.floatingContainer} pointerEvents="box-none">
      <BlurView intensity={Platform.OS === 'ios' ? 70 : 90} tint="light" style={styles.blurView}>
        <View style={styles.contentContainer}>
          {/* Active Tab Indicator Pill */}
          <Animated.View style={[styles.activePill, animatedIndicatorStyle]} />

          {/* Tab Buttons */}
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                ? options.title
                : route.name;

            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            // Icon selector
            const renderIcon = (color: string) => {
              const size = 16;
              switch (route.name) {
                case 'index':
                  return <Home size={size} color={color} />;
                case 'products':
                  return <ShoppingBag size={size} color={color} />;
                case 'cart':
                  return <ShoppingCart size={size} color={color} />;
                case 'chat':
                  return <MessageSquare size={size} color={color} />;
                case 'profile':
                  return <User size={size} color={color} />;
                default:
                  return null;
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabButton}
                activeOpacity={0.8}
              >
                <View style={styles.iconTextWrapper}>
                  {renderIcon(isFocused ? COLORS.gold : COLORS.mutedBrown)}
                  <Text
                    style={[
                      styles.tabLabel,
                      { color: isFocused ? COLORS.gold : COLORS.mutedBrown },
                    ]}
                  >
                    {label.toString()}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: 'Couture',
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Bag',
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Concierge',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Atelier',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floatingContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    zIndex: 1000,
  },
  blurView: {
    width: TAB_BAR_WIDTH,
    height: 58,
    borderRadius: 29,
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.25)',
    overflow: 'hidden',
    backgroundColor: 'rgba(250, 249, 246, 0.88)',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.nearBlack,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    position: 'relative',
  },
  activePill: {
    position: 'absolute',
    left: 4,
    width: TAB_WIDTH,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(197, 160, 89, 0.08)',
    borderWidth: 0.5,
    borderColor: 'rgba(197, 160, 89, 0.14)',
    zIndex: 0,
  },
  tabButton: {
    width: TAB_WIDTH,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  iconTextWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabLabel: {
    fontSize: 7,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
