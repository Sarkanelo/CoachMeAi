import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../theme';

interface BrutalistCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export function BrutalistCard({ children, style }: BrutalistCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.borderWidth,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
  },
});
