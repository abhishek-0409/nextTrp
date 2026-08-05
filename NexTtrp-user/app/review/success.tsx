/**
 * @file app/review/success.tsx
 * @description Review submitted success screen.
 *
 * - Animated green checkmark on mount (spring scale + fade)
 * - "Review Submitted!" heading
 * - Verification notice
 * - "View My Bookings" and "Explore More Packages" CTAs
 * - gestureEnabled: false in _layout.tsx prevents back navigation
 */

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Colors } from '../../constants/colors';

// ── Animated checkmark ────────────────────────────────────────────────────────

function AnimatedCheckmark(): React.ReactElement {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const ringScale = useRef(new Animated.Value(0.6)).current;
  const ringOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(150),
      Animated.parallel([
        // Main circle pop
        Animated.spring(scale, {
          toValue: 1,
          tension: 55,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        // Ripple ring
        Animated.sequence([
          Animated.delay(200),
          Animated.parallel([
            Animated.timing(ringScale, {
              toValue: 1.6,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(ringOpacity, {
              toValue: 0,
              duration: 500,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]),
    ]).start();
  }, [opacity, ringOpacity, ringScale, scale]);

  return (
    <View
      style={checkStyles.wrapper}
      accessibilityRole="image"
      accessibilityLabel="Review submitted successfully"
    >
      {/* Ripple ring */}
      <Animated.View
        style={[
          checkStyles.ring,
          { transform: [{ scale: ringScale }], opacity: ringOpacity },
        ]}
        accessibilityElementsHidden
      />
      {/* Main circle */}
      <Animated.View
        style={[
          checkStyles.circle,
          { transform: [{ scale }], opacity },
        ]}
      >
        <Ionicons name="star" size={46} color="#0F766E" />
      </Animated.View>
    </View>
  );
}

const checkStyles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    height: 120,
    justifyContent: 'center',
    marginBottom: 28,
    width: 120,
  },
  ring: {
    backgroundColor: '#F0FDFA',
    borderRadius: 60,
    height: 120,
    position: 'absolute',
    width: 120,
  },
  circle: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#0F766E' + '30',
    elevation: 6,
    height: 100,
    justifyContent: 'center',
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    width: 100,
  },
});

// ── Main screen ───────────────────────────────────────────────────────────────

export default function ReviewSuccessScreen(): React.ReactElement {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        {/* Hero */}
        <View style={styles.hero}>
          <AnimatedCheckmark />

          <Text style={styles.title}>Review Submitted!</Text>
          <Text style={styles.subtitle}>
            Thank you for sharing your experience
          </Text>

          {/* Verification notice */}
          <View style={styles.noticeCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#0F766E"
            />
            <Text style={styles.noticeText}>
              Your review will be published after verification
            </Text>
          </View>
        </View>

        {/* CTAs */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.replace('/(tabs)/bookings' as never)}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="View my bookings"
          >
            <Ionicons name="list-outline" size={18} color={Colors.white} />
            <Text style={styles.primaryButtonText}>View My Bookings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.replace('/(tabs)' as never)}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Explore more packages"
          >
            <Ionicons name="compass-outline" size={18} color={Colors.primary} />
            <Text style={styles.secondaryButtonText}>Explore More Packages</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </View>
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  hero: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    marginBottom: 24,
    textAlign: 'center',
  },
  noticeCard: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderColor: '#0F766E' + '30',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  noticeText: {
    color: '#0F766E',
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19,
  },
  actions: {
    gap: 12,
    paddingBottom: 8,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderRadius: 16,
    flexDirection: 'row',
    gap: 8,
    height: 54,
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 22,
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderColor: '#E2E8F0',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    height: 54,
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#0F766E',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  bottomSpacer: {
    height: Platform.OS === 'ios' ? 32 : 24,
  },
});
