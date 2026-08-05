/**
 * @file app/(auth)/login.tsx
 * @description NEXTTRP login screen.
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
import { useSignIn } from '../../hooks/useAuth';

function GoogleIcon(): React.ReactElement {
  return (
    <View style={googleStyles.badge}>
      <Text style={googleStyles.letter}>G</Text>
    </View>
  );
}

export default function LoginScreen(): React.ReactElement {
  const insets = useSafeAreaInsets();
  const passwordRef = useRef<TextInput>(null);
  const [showPassword, setShowPassword] = useState(false);
  const auth = useSignIn();
  const isBusy = auth.isPending || auth.isGooglePending;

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
              Welcome back
            </Text>
            <Text style={styles.subtitle}>Sign in to continue your journey</Text>

            <View style={styles.form}>
              <Input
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
                onSubmitEditing={() => passwordRef.current?.focus()}
                editable={!isBusy}
                leftIcon={<Ionicons name="mail-outline" size={18} color="#0F766E" />}
              />

              <Input
                ref={passwordRef}
                label="Password"
                value={auth.password}
                onChangeText={auth.setPassword}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                error={auth.errors.password}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password"
                returnKeyType="done"
                onSubmitEditing={auth.submit}
                editable={!isBusy}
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

              {auth.formError ? (
                <View style={styles.errorPanel} accessibilityRole="alert">
                  <Ionicons name="alert-circle-outline" size={16} color={Colors.error} style={styles.errorIcon} />
                  <Text style={styles.errorText}>{auth.formError}</Text>
                </View>
              ) : null}

              <View style={styles.forgotRow}>
                <Link href="/(auth)/forgot-password" asChild>
                  <TouchableOpacity accessibilityRole="link" disabled={isBusy}>
                    <Text style={styles.linkText}>Forgot password?</Text>
                  </TouchableOpacity>
                </Link>
              </View>

              <Button
                label="Sign In"
                onPress={auth.submit}
                loading={auth.isPending}
                disabled={auth.isGooglePending}
                fullWidth
                style={styles.primaryButton}
              />

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                label="Sign in with Google"
                onPress={auth.signInWithGoogle}
                loading={auth.isGooglePending}
                disabled={auth.isPending}
                variant="outline"
                leftIcon={<GoogleIcon />}
                fullWidth
                style={styles.googleButton}
                labelStyle={styles.googleButtonText}
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>New to NEXTTRP?</Text>
              <Link href="/(auth)/signup" asChild>
                <TouchableOpacity accessibilityRole="link" disabled={isBusy}>
                  <Text style={styles.footerLink}> Create account</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const googleStyles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 10,
    borderWidth: 1,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  letter: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 15,
  },
});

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
  forgotRow: {
    alignItems: 'flex-end',
    marginBottom: 24,
    marginTop: 4,
  },
  linkText: {
    color: '#0F766E',
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#0F766E',
    borderRadius: 16,
    height: 56,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 24,
  },
  dividerLine: {
    backgroundColor: '#E2E8F0',
    flex: 1,
    height: 1,
  },
  dividerText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
    paddingHorizontal: 16,
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 16,
    height: 56,
  },
  googleButtonText: {
    color: '#0F172A',
    fontWeight: '600',
  },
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
