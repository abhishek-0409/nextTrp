/**
 * @file components/ui/Chip.tsx
 * @description NEXTTRP filter chip.
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export interface ChipProps {
  label: string;
  active?: boolean;
  activeTone?: 'orange' | 'blue';
  onPress?: () => void;
  leftIcon?: React.ReactNode;
  accessibilityLabel?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  active = false,
  activeTone = 'orange',
  onPress,
  leftIcon,
  accessibilityLabel,
}) => {
  const isBlue = active && activeTone === 'blue';

  return (
    <Pressable
      style={[
        styles.chip,
        active && styles.chipActiveOrange,
        isBlue && styles.chipActiveBlue,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
      <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 999,
    borderWidth: 1.5,
    flexDirection: 'row',
    minHeight: 36,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  chipActiveOrange: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  chipActiveBlue: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  leftIcon: {
    marginRight: 6,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
