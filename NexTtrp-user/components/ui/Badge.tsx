/**
 * @file components/ui/Badge.tsx
 * @description NEXTTRP badge.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type BadgeType = 'FEATURED' | 'BESTSELLER' | 'VERIFIED' | 'NEW' | 'HOT';

export interface BadgeProps {
  type: BadgeType;
}

export const Badge: React.FC<BadgeProps> = ({ type }) => {
  const label = type === 'VERIFIED' ? 'VERIFIED ✓' : type;

  return (
    <View style={[styles.badge, styles[type]]}>
      <Text style={[styles.label, styles[`${type}Label` as keyof typeof styles] as object]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  // Primary teal — featured packages
  FEATURED: {
    backgroundColor: '#0F766E',
  },
  FEATUREDLabel: {
    color: '#FFFFFF',
  },
  // Coral — bestseller / high-demand (notification-style)
  BESTSELLER: {
    backgroundColor: '#FF6B6B',
  },
  BESTSELLERLabel: {
    color: '#FFFFFF',
  },
  // Turquoise — new arrivals
  NEW: {
    backgroundColor: '#14B8A6',
  },
  NEWLabel: {
    color: '#FFFFFF',
  },
  // Teal surface + teal text — verified
  VERIFIED: {
    backgroundColor: '#F0FDFA',
    borderColor: '#0F766E',
    borderWidth: 1,
  },
  VERIFIEDLabel: {
    color: '#0F766E',
  },
  // Coral dark — hot / trending (notification badge style)
  HOT: {
    backgroundColor: '#FF6B6B',
  },
  HOTLabel: {
    color: '#FFFFFF',
  },
});
