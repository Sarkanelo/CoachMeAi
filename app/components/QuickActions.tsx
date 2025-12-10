import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { theme } from '../theme';

interface QuickActionsProps {
  onNewProgram: () => void;
  onNewWorkout: () => void;
  onHistory: () => void;
}

export function QuickActions({ onNewProgram, onNewWorkout, onHistory }: QuickActionsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>QUICK ACTIONS</Text>
      <View style={styles.actionsRow}>
        <Pressable
          onPress={onNewProgram}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          {({ pressed }) => (
            <>
              <Text style={[styles.actionSymbol, pressed && styles.pressedSymbol]}>+</Text>
              <Text style={[styles.actionLabel, pressed && styles.pressedLabel]}>PROGRAM</Text>
            </>
          )}
        </Pressable>
        
        <Pressable
          onPress={onNewWorkout}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          {({ pressed }) => (
            <>
              <Text style={[styles.actionSymbol, pressed && styles.pressedSymbol]}>+</Text>
              <Text style={[styles.actionLabel, pressed && styles.pressedLabel]}>WORKOUT</Text>
            </>
          )}
        </Pressable>
        
        <Pressable
          onPress={onHistory}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          {({ pressed }) => (
            <>
              <Text style={[styles.actionSymbol, pressed && styles.pressedSymbol]}>→</Text>
              <Text style={[styles.actionLabel, pressed && styles.pressedLabel]}>HISTORY</Text>
            </>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  label: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
    marginBottom: theme.spacing.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    marginHorizontal: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
    borderWidth: theme.borderWidth,
    borderColor: theme.colors.primary,
  },
  pressed: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
    backgroundColor: theme.colors.primary,
  },
  actionSymbol: {
    fontSize: 20,
    fontFamily: theme.typography.heading.fontFamily,
    fontWeight: theme.typography.heading.fontWeight,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  actionLabel: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
  },
  pressedSymbol: {
    color: theme.colors.secondary,
  },
  pressedLabel: {
    color: theme.colors.secondary,
  },
});
