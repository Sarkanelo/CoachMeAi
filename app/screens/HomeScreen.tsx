import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHomeData } from '../hooks/useHomeData';
import { useAuth } from '../hooks/AuthContext';
import { WeeklyStrip } from '../components/WeeklyStrip';
import { TodayWorkoutCard } from '../components/TodayWorkoutCard';
import { QuickActions } from '../components/QuickActions';
import { theme } from '../theme';

interface HomeScreenProps {
  navigation: any;
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { weekData, todaysWorkout, isLoading, isError, error } = useHomeData();
  const { isDevMode } = useAuth();

  const handleStartWorkout = () => {
    if (!todaysWorkout) {
      Alert.alert('NO WORKOUT', 'No workout scheduled for today.');
      return;
    }
    // TODO: Navigate to ActiveWorkoutScreen when implemented
    Alert.alert('COMING SOON', 'Active workout screen will be implemented soon.');
  };

  const handleNewProgram = () => {
    // TODO: Navigate to CreateProgramScreen when implemented
    Alert.alert('COMING SOON', 'Create program screen will be implemented soon.');
  };

  const handleNewWorkout = () => {
    // TODO: Navigate to CreateWorkoutScreen when implemented
    Alert.alert('COMING SOON', 'Create workout screen will be implemented soon.');
  };

  const handleHistory = () => {
    navigation.navigate('History');
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>LOADING...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorLabel}>ERROR</Text>
          <Text style={styles.errorText}>
            {error instanceof Error ? error.message : 'Failed to load data'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isDevMode && (
          <View style={styles.devBanner}>
            <Text style={styles.devBannerText}>🔧 DEV MODE ACTIVE</Text>
          </View>
        )}
        
        <View style={styles.header}>
          <Text style={styles.greeting}>TODAY</Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            }).toUpperCase()}
          </Text>
        </View>

        <WeeklyStrip weekData={weekData} />

        <TodayWorkoutCard workout={todaysWorkout} onStartWorkout={handleStartWorkout} />

        <QuickActions
          onNewProgram={handleNewProgram}
          onNewWorkout={handleNewWorkout}
          onHistory={handleHistory}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  header: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    borderBottomWidth: theme.borderWidth,
    borderBottomColor: theme.colors.primary,
  },
  greeting: {
    fontSize: 32,
    fontFamily: theme.typography.heading.fontFamily,
    fontWeight: theme.typography.heading.fontWeight,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.heading.letterSpacing,
    marginBottom: theme.spacing.xs,
  },
  date: {
    fontSize: 12,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: 12,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: theme.typography.label.letterSpacing,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  errorLabel: {
    fontSize: 18,
    fontFamily: theme.typography.heading.fontFamily,
    fontWeight: theme.typography.heading.fontWeight,
    color: theme.colors.accent,
    textTransform: 'uppercase',
    marginBottom: theme.spacing.sm,
  },
  errorText: {
    fontSize: 12,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  devBanner: {
    backgroundColor: theme.colors.accentCool,
    padding: theme.spacing.sm,
    borderBottomWidth: theme.borderWidth,
    borderBottomColor: theme.colors.primary,
  },
  devBannerText: {
    fontSize: 10,
    fontFamily: theme.typography.label.fontFamily,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontWeight: '700',
  },
});
