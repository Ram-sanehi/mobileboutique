import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { supabase } from '../services/supabase';
import { COLORS } from '../constants/theme';

export default function OAuthCallbackScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const handleUrl = async (url: string) => {
      try {
        console.log('OAuth Callback URL:', url);
        // Parse access_token and refresh_token from the URL.
        const parsed = Linking.parse(url);
        
        let accessToken = (parsed.queryParams?.access_token || '') as string;
        let refreshToken = (parsed.queryParams?.refresh_token || '') as string;

        // Fallback: manually parse hash/query string from raw URL
        if (!accessToken || !refreshToken) {
          const matchAccess = url.match(/[#?&]access_token=([^&]+)/);
          const matchRefresh = url.match(/[#?&]refresh_token=([^&]+)/);
          if (matchAccess) accessToken = decodeURIComponent(matchAccess[1]);
          if (matchRefresh) refreshToken = decodeURIComponent(matchRefresh[1]);
        }

        if (accessToken && refreshToken && supabase) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
          
          Alert.alert('Session Verified', 'Welcome back to Atelier Sanjh Couture.');
          router.replace('/(tabs)/profile');
        } else {
          // If no token was found, check if supabase already has user session or redirect back to login
          if (supabase) {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
              router.replace('/(tabs)/profile');
              return;
            }
          }
          Alert.alert('Authentication Pending', 'Connecting your profile...');
          router.replace('/(auth)/login');
        }
      } catch (err: any) {
        console.error('OAuth handling error:', err);
        Alert.alert('Authentication Error', err.message || 'Could not verify OAuth credentials.');
        router.replace('/(auth)/login');
      }
    };

    // Check initial URL
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleUrl(url);
      } else {
        // Fallback: search params
        const qToken = params.access_token as string;
        const qRefresh = params.refresh_token as string;
        if (qToken && qRefresh && supabase) {
          supabase.auth.setSession({
            access_token: qToken,
            refresh_token: qRefresh,
          }).then(({ error }) => {
            if (!error) {
              Alert.alert('Session Verified', 'Welcome back to Atelier Sanjh Couture.');
              router.replace('/(tabs)/profile');
            } else {
              router.replace('/(auth)/login');
            }
          });
        } else {
          router.replace('/(auth)/login');
        }
      }
    });

    // Subscribe to deep links
    const subscription = Linking.addEventListener('url', (event) => {
      handleUrl(event.url);
    });

    return () => {
      subscription.remove();
    };
  }, [params]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.gold} />
      <Text style={styles.title}>ESTABLISHING CONNECTION</Text>
      <Text style={styles.subtitle}>Verifying your secure digital signature...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.ivory,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontFamily: 'CormorantGaramond-Bold',
    fontSize: 20,
    color: COLORS.nearBlack,
    letterSpacing: 2,
    marginTop: 24,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: COLORS.mutedBrown,
    textAlign: 'center',
    marginTop: 8,
  },
});
