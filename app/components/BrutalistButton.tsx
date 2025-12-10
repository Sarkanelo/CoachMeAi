import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../theme';

interface BrutalistButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'default' | 'cta';
  style?: ViewStyle;
}

export function BrutalistButton({ title, onPress, variant = 'default', style }: BrutalistButtonProps) {
  const isCTA = variant === 'cta';
  
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isCTA ? styles.ctaButton : styles.defaultButton,
        pressed && !isCTA && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, isCTA ? styles.ctaText : styles.defaultText]}>
        {title.toUpperCase()}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  defaultButton: {
    backgroundColor: 'transparent',
    borderWidth: theme.borderWidth,
    borderColor: theme.colors.primary,
  },
  ctaButton: {
    backgroundColor: theme.colors.accent,
    borderWidth: theme.borderWidth,
    borderColor: theme.colors.primary,
  },
  pressed: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
    backgroundColor: theme.colors.primary,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  defaultText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.label.fontFamily,
  },
  ctaText: {
    color: theme.colors.secondary,
    fontFamily: theme.typography.label.fontFamily,
  },
});
