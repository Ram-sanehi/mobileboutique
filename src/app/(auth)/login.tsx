import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, KeyRound, Sparkles } from 'lucide-react-native';
import { COLORS, SPACING, LAYOUT, SHADOWS } from '../../constants/theme';
import { useStore } from '../../context/store';
import LuxuryInput from '../../components/LuxuryInput';
import LuxuryButton from '../../components/LuxuryButton';
import { supabase } from '../../services/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useStore();
  const insets = useSafeAreaInsets();

  const [authType, setAuthType] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ credential?: string; password?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (authType === 'email') {
      if (!email.trim()) {
        newErrors.credential = 'Email address is required.';
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        newErrors.credential = 'Please enter a valid email address.';
      }
    } else {
      if (!phone.trim()) {
        newErrors.credential = 'Phone number is required.';
      } else if (phone.length < 10) {
        newErrors.credential = 'Please enter a valid phone coordinate.';
      }
    }
    
    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = async () => {
    if (!validate()) return;

    setLoading(true);
    const credential = authType === 'email' ? email : phone;
    const success = await signIn(credential, password, authType);
    setLoading(false);

    if (success) {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    }
  };

  const handleForgotPassword = async () => {
    if (authType !== 'email') {
      Alert.alert('Email Required', 'Please select email tab and enter your email address to reset password.');
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Valid Email Required', 'Please enter your email coordinate first.');
      return;
    }
    
    setLoading(true);
    try {
      if (supabase) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: 'ateliersanjh://reset-password',
        });
        if (error) throw error;
        Alert.alert('Reset Link Sent', 'A secure password reset link has been dispatched to your email address.');
      } else {
        Alert.alert('Reset Link Sent (Simulated)', `A simulated password reset code has been sent to ${email}.`);
      }
    } catch (err: any) {
      Alert.alert('Reset Failed', err.message || 'Unable to dispatch reset link.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      if (supabase) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: 'ateliersanjhmobile://oauth-callback',
          }
        });
        if (error) throw error;
        Alert.alert('Google Sign-In', 'Redirecting to Google authentication portal...');
      } else {
        await signIn('google.client@ateliersanjh.com', 'google-oauth', 'email');
        Alert.alert('Success', 'Successfully signed in via Google Account.');
      }
    } catch (err: any) {
      Alert.alert('Google Sign-In Failed', err.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.safeArea}>
      {/* Floating Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12), height: 52 + insets.top }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={styles.headerCircleBtn}
        >
          <ChevronLeft size={20} color={COLORS.nearBlack} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SECURE ACCESS</Text>
        <View style={styles.emptyHeaderBtn} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Logo Brand Branding */}
          <View style={styles.brandContainer}>
            <Sparkles size={24} color={COLORS.gold} style={styles.logoIcon} />
            <Text style={styles.brandTitle}>ATELIER SANJH</Text>
            <Text style={styles.brandSubtitle}>C O U T U R E</Text>
          </View>

          {/* Form Card */}
          <View style={[styles.formCard, SHADOWS.darkSoft]}>
            {/* Tab selector */}
            <View style={styles.tabContainer}>
              <TouchableOpacity
                onPress={() => {
                  setAuthType('email');
                  setErrors({});
                }}
                style={[styles.tab, authType === 'email' && styles.activeTab]}
              >
                <Text style={[styles.tabText, authType === 'email' && styles.activeTabText]}>EMAIL</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setAuthType('phone');
                  setErrors({});
                }}
                style={[styles.tab, authType === 'phone' && styles.activeTab]}
              >
                <Text style={[styles.tabText, authType === 'phone' && styles.activeTabText]}>PHONE</Text>
              </TouchableOpacity>
            </View>

            {authType === 'email' ? (
              <LuxuryInput
                label="Email Coordinate"
                value={email}
                onChangeText={setEmail}
                placeholder="client@ateliersanjh.com"
                keyboardType="email-address"
                error={errors.credential}
              />
            ) : (
              <LuxuryInput
                label="Phone Coordinate"
                value={phone}
                onChangeText={setPhone}
                placeholder="+91 99999 88888"
                keyboardType="phone-pad"
                error={errors.credential}
              />
            )}

            <LuxuryInput
              label="Password Code"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              error={errors.password}
            />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleForgotPassword}
              style={styles.forgotBtn}
            >
              <Text style={styles.forgotBtnText}>Forgot Password?</Text>
            </TouchableOpacity>

            <LuxuryButton
              title="Sign In"
              variant="solid"
              loading={loading}
              onPress={handleSignIn}
              style={styles.signInBtn}
            />

            <View style={styles.oauthDivider}>
              <View style={styles.oauthLine} />
              <Text style={styles.oauthText}>OR CONTINUE WITH</Text>
              <View style={styles.oauthLine} />
            </View>

            <LuxuryButton
              title="Google Account"
              variant="outline"
              onPress={handleGoogleSignIn}
              style={styles.googleBtn}
            />
          </View>

          {/* Switch to signup link */}
          <View style={styles.signupLinkContainer}>
            <Text style={styles.signupText}>New client to Atelier Sanjh? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
              <Text style={styles.signupLinkText}>Register Profile</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl,
    justifyContent: 'center',
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  logoIcon: {
    marginBottom: SPACING.xs,
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.nearBlack,
    letterSpacing: 5,
  },
  brandSubtitle: {
    fontSize: 9,
    fontWeight: '500',
    color: COLORS.gold,
    letterSpacing: 4,
    marginTop: 2,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 89, 0.22)',
    borderRadius: LAYOUT.borderRadius.sm,
    padding: SPACING.xl,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.gold,
  },
  tabText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    letterSpacing: 1.5,
  },
  activeTabText: {
    color: COLORS.nearBlack,
  },
  signInBtn: {
    marginTop: SPACING.md,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.lg,
    marginTop: -SPACING.xs,
  },
  forgotBtnText: {
    fontSize: 9.5,
    fontWeight: '500',
    color: COLORS.gold,
    textDecorationLine: 'underline',
  },
  oauthDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  oauthLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: COLORS.border,
  },
  oauthText: {
    fontSize: 8.5,
    fontWeight: '600',
    color: COLORS.mutedBrown,
    marginHorizontal: SPACING.md,
    letterSpacing: 1.5,
  },
  googleBtn: {
    borderColor: COLORS.border,
  },
  signupLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.xl,
  },
  signupText: {
    fontSize: 11,
    color: COLORS.mutedBrown,
  },
  signupLinkText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.gold,
    textDecorationLine: 'underline',
  },
});
