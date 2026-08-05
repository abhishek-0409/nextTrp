/**
 * @file constants/colors.ts
 * @description NEXTTRP brand palette — Deep Teal 2026 redesign.
 */

export const Colors = {
  // ── Primary Brand — Deep Teal ─────────────────────────────────────────────
  primary: '#0F766E',
  primaryDark: '#0D5C56',
  primaryLight: '#F0FDFA',
  primaryUltraLight: '#CCFBF1',

  // ── Secondary — Turquoise ─────────────────────────────────────────────────
  secondary: '#14B8A6',
  secondaryDark: '#0D9488',
  secondaryLight: '#CCFBF1',

  // ── Accent — Sky Cyan ─────────────────────────────────────────────────────
  accent: '#22D3EE',
  accentDark: '#06B6D4',
  accentLight: '#CFFAFE',

  // ── CTA / Highlight — Coral ───────────────────────────────────────────────
  coral: '#FF6B6B',
  coralDark: '#E85555',
  coralLight: '#FFE4E4',

  // ── Dark / Slate ──────────────────────────────────────────────────────────
  navy: '#0F172A',
  navyMedium: '#1E293B',
  navyLight: '#334155',

  // ── Backgrounds ───────────────────────────────────────────────────────────
  background: '#FFFFFF',
  backgroundWhite: '#FFFFFF',
  backgroundSoft: '#F0FDFA',
  surface: '#F0FDFA',

  // ── Text ──────────────────────────────────────────────────────────────────
  text: '#0F172A',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  textWhite: '#FFFFFF',
  textTeal: '#0F766E',

  // ── UI Chrome ─────────────────────────────────────────────────────────────
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  divider: '#E2E8F0',

  // ── Semantic ──────────────────────────────────────────────────────────────
  star: '#F59E0B',
  error: '#EF4444',
  success: '#22C55E',
  warning: '#F59E0B',

  // ── Shadows & Overlays ────────────────────────────────────────────────────
  shadowTeal: 'rgba(15,118,110,0.20)',
  shadowNavy: 'rgba(15,23,42,0.10)',
  shadowDark: 'rgba(0,0,0,0.06)',
  overlay: 'rgba(15,23,42,0.55)',
  overlayLight: 'rgba(15,23,42,0.30)',

  // ── Tab Bar ───────────────────────────────────────────────────────────────
  tabActive: '#0F766E',
  tabInactive: '#94A3B8',
  tabBackground: '#FFFFFF',

  // ── Compatibility aliases (keep shape so existing imports compile) ─────────
  backgroundBase: '#FFFFFF',
  backgroundDeep: '#F0FDFA',
  backgroundLayer1: '#FFFFFF',
  backgroundLayer2: '#F0FDFA',
  backgroundLayer3: '#CCFBF1',
  backgroundSecondary: '#FFFFFF',
  surfacePrimary: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceElevated1: '#FFFFFF',
  surfaceElevated2: '#F0FDFA',
  surfacePressed: '#CCFBF1',
  surfaceBorder: '#E2E8F0',
  surfaceBorderStrong: '#CBD5E1',
  surfaceBorderDim: '#F1F5F9',
  glassPrimary: '#FFFFFF',
  glassSecondary: '#F0FDFA',
  glassTertiary: '#CCFBF1',
  glassHighlight: '#FFFFFF',
  glassBorder: '#E2E8F0',
  glassBorderBright: '#CBD5E1',
  glassBorderDim: '#F1F5F9',
  primaryDeep: '#0D5C56',
  primaryGlow: '#F0FDFA',
  primaryGlowStrong: 'rgba(15,118,110,0.20)',
  accentViolet: '#14B8A6',
  accentGold: '#F59E0B',
  accentGlow: '#CFFAFE',
  gold: '#F59E0B',
  goldGlow: '#FEF3C7',
  textPrimary: '#0F172A',
  textTertiary: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  textGlow: '#0F766E',
  textInverse: '#FFFFFF',
  textOrange: '#0F766E',
  textBlue: '#14B8A6',
  muted: '#94A3B8',
  white: '#FFFFFF',
  errorLight: '#FEE2E2',
  errorGlow: 'rgba(239,68,68,0.12)',
  successLight: '#DCFCE7',
  warningLight: '#FEF3C7',
  info: '#22D3EE',
  infoLight: '#CFFAFE',
  wishlistActive: '#EF4444',
  wishlistInactive: '#94A3B8',
  tabBarActive: '#0F766E',
  tabBarInactive: '#94A3B8',
  tabBarBackground: '#FFFFFF',
  shadow: 'rgba(15,23,42,0.10)',
  shadowCard: 'rgba(15,23,42,0.10)',
  shadowOrange: 'rgba(15,118,110,0.20)',
  overlayGlass: 'rgba(15,23,42,0.55)',
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof Colors;
