import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BrutalistCard } from './BrutalistCard';
import { BrutalistButton } from './BrutalistButton';
import { theme } from '../theme';

interface TodaysWorkout {
  scheduledWorkoutId: string;
  workoutName: string;
  programName?: string;
  programId?: string;
  templateId: string;
  isProgramWorkout: boolean;
}

interface TodayWorkoutCardProps {
  workout: TodaysWorkout | null;
  onStartWorkout: () => void;
}

export function TodayWorkoutCard({ workout, onStartWorkout }: TodayWorkoutCardProps) {
  if (!workout) {
    return (
      <BrutalistCard style={styles.card}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyLabel}>NO WORKOUT SCHEDULED</Text>
          <Text style={styles.emptySubtext}>REST DAY</Text>
        </View>
      </BrutalistCard>
    );
  }

  return (
    <BrutalistCard style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>TODAY'S WORKOUT</Text>
        <Text style={styles.timestamp}>{new Date().toLocaleTimeString('en-US', { hour12: false })}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.workoutName}>"{workout.workoutName}"</Text>
        {workout.programName && (
          <Text style={styles.programLabel}>FROM: {workout.programName.toUpperCase()}</Text>
        )}
      </View>
      
      <View style={styles.footer}>
        <BrutalistButton
          title="START WORKOUT"
          onPress={onStartWorkout}
          variant="cta"
          style={styles.startButton}
        />
      </View>
    </BrutalistCard>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primary,
  },
  label: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
  },
  timestamp: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
  },
  content: {
    marginVertical: theme.spacing.md,
  },
  workoutName: {
    fontSize: 24,
    fontFamily: theme.typography.heading.fontFamily,
    fontWeight: theme.typography.heading.fontWeight,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.heading.letterSpacing,
    marginBottom: theme.spacing.sm,
  },
  programLabel: {
    fontSize: 11,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
  },
  footer: {
    marginTop: theme.spacing.md,
  },
  startButton: {
    width: '100%',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  emptyLabel: {
    fontSize: 14,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
    marginBottom: theme.spacing.xs,
  },
  emptySubtext: {
    fontSize: 18,
    fontFamily: theme.typography.heading.fontFamily,
    fontWeight: theme.typography.heading.fontWeight,
    color: theme.colors.grey,
    textTransform: 'uppercase',
  },
});
