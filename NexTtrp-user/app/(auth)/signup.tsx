/**
 * @file app/(auth)/signup.tsx
 * @description NEXTTRP signup screen.
 */

import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Colors } from '../../constants/colors';
import { useSignUp } from '../../hooks/useAuth';

export default function SignUpScreen(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const auth = useSignUp();

  const hasPassword = auth.password.length > 0;
  const isWeak = hasPassword && auth.passwordStrength === 'weak';
  const isMedium = auth.passwordStrength === 'medium';
  const isStrong = auth.passwordStrength === 'strong';
  const strengthLabel = isStrong ? 'Strong' : isMedium ? 'Medium' : 'Weak';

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
            <View style={styles.heroIconWrap}>
              <Ionicons name="airplane" size={40} color="rgba(255,255,255,0.9)" />
            </View>
            <Text style={styles.logoText}>NEXTTRP</Text>
            <Text style={styles.tagline}>Your Journey, Beautifully Planned</Text>
          </View>

          {/* ── Form ── */}
          <View style={styles.content}>
            <Text style={styles.title} accessibilityRole="header">
              Create account
            </Text>
            <Text style={styles.subtitle}>Start planning smarter trips today</Text>

            <View style={styles.form}>
              <Input
                label="Full name"
                value={auth.fullName}
                onChangeText={auth.setFullName}
                placeholder="Rahul Sharma"
                error={auth.errors.fullName}
                autoCapitalize="words"
                autoCorrect={false}
                autoComplete="name"
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="person-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={emailRef}
                label="Email"
                value={auth.email}
                onChangeText={auth.setEmail}
                placeholder="you@example.com"
                error={auth.errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                returnKeyType="next"
                onSubmitEditing={() => phoneRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="mail-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={phoneRef}
                label="Phone"
                value={auth.phone}
                onChangeText={auth.setPhone}
                placeholder="10-digit mobile number"
                error={auth.errors.phone}
                keyboardType="phone-pad"
                returnKeyType="next"
                onSubmitEditing={() => cityRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="call-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={cityRef}
                label="City"
                value={auth.city}
                onChangeText={auth.setCity}
                placeholder="Mumbai"
                error={auth.errors.city}
                autoCapitalize="words"
                returnKeyType="next"
                onSubmitEditing={() => stateRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="business-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={stateRef}
                label="State"
                value={auth.state}
                onChangeText={auth.setState}
                placeholder="Maharashtra"
                error={auth.errors.state}
                autoCapitalize="words"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="map-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={passwordRef}
                label="Password"
                value={auth.password}
                onChangeText={auth.setPassword}
                placeholder="Minimum 6 characters"
                secureTextEntry={!showPassword}
                error={auth.errors.password}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                returnKeyType="next"
                onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="lock-closed-outline" size={18} color="#0F766E" />}
                rightIcon={
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color="#0F766E"
                  />
                }
                onRightIconPress={() => setShowPassword((current) => !current)}
              />

              {hasPassword ? (
                <View
                  style={styles.strengthBlock}
                  accessibilityLabel={`Password strength: ${strengthLabel}`}
                  accessibilityRole="progressbar"
                >
                  <View style={styles.strengthHeader}>
                    <Text style={styles.strengthLabel}>Password strength</Text>
                    <Text
                      style={[
                        styles.strengthValue,
                        isWeak && styles.strengthValueWeak,
                        isMedium && styles.strengthValueMedium,
                        isStrong && styles.strengthValueStrong,
                      ]}
                    >
                      {strengthLabel}
                    </Text>
                  </View>
                  <View style={styles.strengthMeter}>
                    <View
                      style={[
                        styles.strengthSegment,
                        isWeak && styles.strengthWeak,
                        isMedium && styles.strengthMedium,
                        isStrong && styles.strengthStrong,
                      ]}
                    />
                    <View
                      style={[
                        styles.strengthSegment,
                        (isMedium || isStrong) && styles.strengthMedium,
                        isStrong && styles.strengthStrong,
                      ]}
                    />
                    <View
                      style={[
                        styles.strengthSegment,
                        isStrong && styles.strengthStrong,
                      ]}
                    />
                  </View>
                </View>
              ) : null}

              <Input
                ref={confirmPasswordRef}
                label="Confirm password"
                value={auth.confirmPassword}
                onChangeText={auth.setConfirmPassword}
                placeholder="Re-enter your password"
                secureTextEntry={!showConfirmPassword}
                error={auth.errors.confirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                returnKeyType="done"
                onSubmitEditing={auth.submit}
                editable={!auth.isPending}
                leftIcon={<Ionicons name="shield-checkmark-outline" size={18} color="#0F766E" />}
                rightIcon={
                  <Ionicons
                    name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color="#0F766E"
                  />
                }
                onRightIconPress={() => setShowConfirmPassword((current) => !current)}
              />

              {auth.formError ? (
                <View style={styles.errorPanel} accessibilityRole="alert">
                  <Ionicons name="alert-circle-outline" size={16} color={Colors.error} style={styles.errorIcon} />
                  <Text style={styles.errorText}>{auth.formError}</Text>
                </View>
              ) : null}

              <Button
                label="Create Account"
                onPress={auth.submit}
                loading={auth.isPending}
                fullWidth
                style={styles.primaryButton}
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity accessibilityRole="link" disabled={auth.isPending}>
                  <Text style={styles.footerLink}> Sign in</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
  title: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  form: {
    marginTop: 28,
  },

  // ── Password strength ─────────────────────────────────────────
  strengthBlock: {
    marginBottom: 16,
    marginTop: -4,
  },
  strengthHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  strengthLabel: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },
  strengthValue: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
  },
  strengthValueWeak: {
    color: Colors.error,
  },
  strengthValueMedium: {
    color: Colors.warning,
  },
  strengthValueStrong: {
    color: Colors.success,
  },
  strengthMeter: {
    flexDirection: 'row',
    gap: 6,
  },
  strengthSegment: {
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    flex: 1,
    height: 6,
  },
  strengthWeak: {
    backgroundColor: Colors.error,
  },
  strengthMedium: {
    backgroundColor: Colors.warning,
  },
  strengthStrong: {
    backgroundColor: Colors.success,
  },

  // ── Error ─────────────────────────────────────────────────────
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

  // ── CTA ───────────────────────────────────────────────────────
  primaryButton: {
    backgroundColor: '#0F766E',
    borderRadius: 16,
    height: 56,
    marginTop: 8,
  },

  // ── Footer ────────────────────────────────────────────────────
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 32,
    paddingTop: 28,
  },
  footerText: {
    color: '#64748B',
    fontSize: 14,
  },
  footerLink: {
    color: '#0F766E',
    fontSize: 14,
    fontWeight: '700',
  },
});
