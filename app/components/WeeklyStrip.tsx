import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface DayData {
  date: string;
  dayName: string;
  isToday: boolean;
  plannedCount: number;
  completedCount: number;
}

interface WeeklyStripProps {
  weekData: DayData[];
}

export function WeeklyStrip({ weekData }: WeeklyStripProps) {
  return (
    <View style={styles.container}>
      {weekData.map((day) => (
        <View key={day.date} style={styles.dayContainer}>
          <Text style={[styles.dayLabel, day.isToday && styles.todayLabel]}>
            {day.dayName}
          </Text>
          <View style={styles.indicators}>
            {day.plannedCount > 0 && (
              <View
                style={[
                  styles.indicator,
                  styles.plannedIndicator,
                  day.completedCount > 0 && styles.completedIndicator,
                ]}
              />
            )}
            {day.plannedCount === 0 && day.completedCount === 0 && (
              <View style={styles.emptyIndicator} />
            )}
          </View>
          {day.isToday && <View style={styles.todayMarker} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    backgroundColor: theme.colors.background,
    borderTopWidth: theme.borderWidth,
    borderBottomWidth: theme.borderWidth,
    borderColor: theme.colors.primary,
  },
  dayContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayLabel: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
    marginBottom: theme.spacing.xs,
  },
  todayLabel: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  indicators: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 24,
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  plannedIndicator: {
    backgroundColor: 'transparent',
  },
  completedIndicator: {
    backgroundColor: theme.colors.primary,
  },
  emptyIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.grey,
    opacity: 0.3,
  },
  todayMarker: {
    position: 'absolute',
    bottom: -theme.spacing.sm,
    width: 20,
    height: 3,
    backgroundColor: theme.colors.accent,
  },
});
