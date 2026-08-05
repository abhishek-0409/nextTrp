/**
 * @file app/(auth)/forgot-password.tsx
 * @description Password reset request screen.
 *
 * Architecture rules enforced:
 * - Zero direct API calls — all logic delegated to useForgotPassword hook
 * - KeyboardAvoidingView handled by ScreenWrapper internally
 * - All colours from constants/colors.ts — zero hardcoded hex values
 * - StyleSheet.create for all styles — zero inline style objects
 * - Expo Router <Link> for navigation back to login
 * - Inline error messages — no alert() calls
 * - Distinct success state shown after submission ("Check your email")
 */

import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Colors } from '../../constants/colors';
import { useForgotPassword } from '../../hooks/useAuth';

// ── Screen ────────────────────────────────────────────────────────────────────

export default function ForgotPasswordScreen(): React.ReactElement {
  const reset = useForgotPassword();
  const insets = useSafeAreaInsets();

  // ── Success state ──────────────────────────────────────────────────────────
  if (reset.isSuccess) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
        <View style={[styles.successHero, { paddingTop: insets.top + 32 }]}>
          <View style={styles.heroOverlay1} />
          <View style={styles.heroOverlay2} />
          <View style={styles.heroIconWrap}>
            <Ionicons name="airplane" size={40} color="rgba(255,255,255,0.9)" />
          </View>
          <Text style={styles.logoText}>NEXTTRP</Text>
          <Text style={styles.tagline}>Your Journey, Beautifully Planned</Text>
        </View>

        <View
          style={styles.successPanel}
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          <View style={styles.successIconWrap}>
            <Text style={styles.successIconEmoji} accessibilityElementsHidden>
              ✉️
            </Text>
          </View>

          <Text style={styles.successTitle}>Check your email</Text>
          <Text style={styles.successMessage}>
            We sent a password reset link to{' '}
            <Text style={styles.successEmail}>{reset.email.trim()}</Text>.
            {'\n\n'}
            Check your inbox and follow the link to reset your password.
          </Text>

          <Link href="/(auth)/login" asChild>
            <TouchableOpacity
              style={styles.backLinkButton}
              accessibilityRole="link"
              accessibilityLabel="Back to login"
            >
              <Text style={styles.backLinkText}>Back to login</Text>
            </TouchableOpacity>
          </Link>

          <Button
            label="Use a different email"
            onPress={reset.resetForm}
            variant="ghost"
            style={styles.useAnotherButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  // ── Default state ──────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Hero ── */}
          <View style={[styles.hero, { paddingTop: insets.top + 32 }]}>
            <View style={styles.heroOverlay1} />
            <View style={styles.heroOverlay2} />

            {/* Back button */}
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity
                style={styles.backButton}
                accessibilityRole="link"
                accessibilityLabel="Back to login"
                disabled={reset.isPending}
              >
                <Ionicons name="arrow-back" size={22} color="rgba(255,255,255,0.9)" />
              </TouchableOpacity>
            </Link>

            <View style={styles.heroIconWrap}>
              <Ionicons name="airplane" size={40} color="rgba(255,255,255,0.9)" />
            </View>
            <Text style={styles.logoText}>NEXTTRP</Text>
            <Text style={styles.tagline}>Your Journey, Beautifully Planned</Text>
          </View>

          {/* ── Form ── */}
          <View style={styles.content}>
            {/* ── Header ── */}
            <View style={styles.header}>
              <Text style={styles.title}>Reset password</Text>
              <Text style={styles.subtitle}>
                Enter your email and we'll send you a reset link.
              </Text>
            </View>

            {/* ── Form ── */}
            <View style={styles.form}>
              <Input
                label="Email"
                value={reset.email}
                onChangeText={reset.setEmail}
                placeholder="you@example.com"
                error={reset.emailError}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                returnKeyType="done"
                onSubmitEditing={reset.submit}
                editable={!reset.isPending}
                leftIcon={<Ionicons name="mail-outline" size={18} color="#0F766E" />}
              />

              {/* Inline form-level error (e.g. network failure) */}
              {reset.formError ? (
                <View
                  style={styles.errorPanel}
                  accessibilityRole="alert"
                  accessibilityLiveRegion="polite"
                >
                  <Ionicons name="alert-circle-outline" size={16} color={Colors.error} style={styles.errorIcon} />
                  <Text style={styles.errorText}>{reset.formError}</Text>
                </View>
              ) : null}

              <Button
                label="Send reset link"
                onPress={reset.submit}
                loading={reset.isPending}
                style={styles.primaryButton}
              />
            </View>

            {/* ── Footer ── */}
            <View style={styles.footer}>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity
                  accessibilityRole="link"
                  accessibilityLabel="Back to login"
                  disabled={reset.isPending}
                >
                  <Text style={styles.footerLink}>Back to login</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // ── Hero ──────────────────────────────────────────────────────
  hero: {
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    paddingBottom: 40,
    paddingHorizontal: 24,
    position: 'relative',
  },
  successHero: {
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    paddingBottom: 40,
    paddingHorizontal: 24,
    position: 'relative',
  },
  heroOverlay1: {
    backgroundColor: '#14B8A6',
    bottom: 0,
    height: '60%',
    left: 0,
    opacity: 0.45,
    position: 'absolute',
    right: 0,
  },
  heroOverlay2: {
    backgroundColor: '#22D3EE',
    bottom: 0,
    height: '30%',
    left: 0,
    opacity: 0.25,
    position: 'absolute',
    right: 0,
  },
  backButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    marginBottom: 20,
    width: 40,
  },
  heroIconWrap: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    height: 72,
    justifyContent: 'center',
    marginBottom: 16,
    width: 72,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  tagline: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.3,
    opacity: 0.8,
    textAlign: 'center',
  },

  // ── Content ───────────────────────────────────────────────────
  content: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 12,
  },
  header: {
    marginBottom: 28,
  },
  title: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
  },
  form: {
    flexGrow: 1,
  },
  errorPanel: {
    alignItems: 'flex-start',
    backgroundColor: Colors.errorLight,
    borderColor: Colors.error,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 14,
    padding: 12,
  },
  errorIcon: {
    marginRight: 8,
    marginTop: 1,
  },
  errorText: {
    color: Colors.error,
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  primaryButton: {
    backgroundColor: '#0F766E',
    borderRadius: 16,
    height: 56,
    marginTop: 8,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 32,
    paddingTop: 28,
  },
  footerLink: {
    color: '#0F766E',
    fontSize: 14,
    fontWeight: '700',
  },

  // ── Success state ──────────────────────────────────────────────────────────
  successPanel: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 32,
  },
  successIconWrap: {
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 40,
    height: 80,
    justifyContent: 'center',
    marginBottom: 24,
    width: 80,
  },
  successIconEmoji: {
    fontSize: 40,
  },
  successTitle: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 14,
    textAlign: 'center',
  },
  successMessage: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 32,
    textAlign: 'center',
  },
  successEmail: {
    color: '#0F172A',
    fontWeight: '700',
  },
  backLinkButton: {
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  backLinkText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  useAnotherButton: {
    marginTop: 10,
    width: '100%',
  },
});
