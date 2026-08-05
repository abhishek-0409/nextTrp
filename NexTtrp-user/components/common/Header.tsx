/**
 * @file components/common/Header.tsx
 * @description NEXTTRP light header.
 */

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Shadows } from '../../constants/shadows';

export interface HeaderAction {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  accessibilityLabel: string;
}

export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  actions?: HeaderAction[];
  style?: ViewStyle;
  showLogo?: boolean;
  logoText?: string;
}

const HIT_SLOP = {
  bottom: 8,
  left: 8,
  right: 8,
  top: 8,
};

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  onBack,
  actions = [],
  style,
  showLogo = false,
  logoText = 'NEXTTRP',
}) => {
  const handleBack = (): void => {
    if (onBack) {
      onBack();
      return;
    }
    router.back();
  };

  return (
    <View style={[styles.header, style]}>
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity
            style={[styles.circleButton, Shadows.soft]}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={HIT_SLOP}
          >
            <Ionicons name="chevron-back" size={20} color={Colors.navy} />
          </TouchableOpacity>
        ) : showLogo ? (
          <Text style={styles.logo}>{logoText}</Text>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>

      {title ? (
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={styles.titlePlaceholder} />
      )}

      <View style={styles.right}>
        {actions.map((action) => (
          <TouchableOpacity
            key={action.accessibilityLabel}
            style={[styles.circleButton, Shadows.soft]}
            onPress={action.onPress}
            accessibilityRole="button"
            accessibilityLabel={action.accessibilityLabel}
            hitSlop={HIT_SLOP}
          >
            <Ionicons name={action.icon} size={20} color={Colors.navy} />
          </TouchableOpacity>
        ))}
        {actions.length === 0 ? <View style={styles.placeholder} /> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    backgroundColor: Colors.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 60,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  left: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: 48,
  },
  right: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
    minWidth: 48,
  },
  circleButton: {
    alignItems: 'center',
    backgroundColor: Colors.backgroundSoft,
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    color: Colors.navy,
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 8,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  titlePlaceholder: {
    flex: 1,
  },
  logo: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  placeholder: {
    width: 40,
  },
});
