/**
 * @file components/ui/Card.tsx
 * @description NEXTTRP animated card.
 */

import React from 'react';
import { Animated, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { use3DCard } from '../../utils/animations';

export interface CardProps {
  children: React.ReactNode;
  padding?: number;
  onPress?: () => void;
  style?: ViewStyle;
  accessibilityLabel?: string;
  glowColor?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 16,
  onPress,
  style,
  accessibilityLabel,
  glowColor: _glowColor,
}) => {
  const card3D = use3DCard();

  return (
    <Animated.View style={[card3D.animatedStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={card3D.onPressIn}
        onPressOut={card3D.onPressOut}
        disabled={!onPress}
        accessibilityRole={onPress ? 'button' : 'none'}
        accessibilityLabel={accessibilityLabel}
      >
        <View style={[styles.card, style, { padding }]}>
          {children}
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    elevation: 6,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
});
