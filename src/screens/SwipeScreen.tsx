import React, { useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { SwipeCard, SwipeActions } from '../components';
import { useSwipeStore } from '../store';
import { colors, typography, spacing } from '../theme';
import { SwipeDirection } from '../types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const SwipeScreen: React.FC = () => {
  const { profiles, currentIndex, swipe, undoSwipe, swipeHistory, resetProfiles } = useSwipeStore();
  const swipeCardRef = useRef<any>(null);

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  const handleSwipe = (direction: SwipeDirection) => {
    swipe(direction);
  };

  const handleButtonSwipe = (direction: SwipeDirection) => {
    // Trigger swipe animation from button press
    handleSwipe(direction);
  };

  if (currentIndex >= profiles.length) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>bumble</Text>
          <Ionicons name="filter" size={24} color={colors.textSecondary} />
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={80} color={colors.textTertiary} />
          <Text style={styles.emptyTitle}>No more profiles</Text>
          <Text style={styles.emptySubtitle}>
            Check back later for new people in your area
          </Text>
          <View style={styles.resetButton}>
            <Ionicons name="refresh" size={24} color={colors.primary} onPress={resetProfiles} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>bumble</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="filter" size={24} color={colors.textSecondary} />
        </View>
      </View>

      <View style={styles.cardsContainer}>
        {nextProfile && (
          <SwipeCard
            key={nextProfile.id}
            profile={nextProfile}
            onSwipe={() => {}}
            isFirst={false}
          />
        )}
        {currentProfile && (
          <SwipeCard
            key={currentProfile.id}
            profile={currentProfile}
            onSwipe={handleSwipe}
            isFirst={true}
          />
        )}
      </View>

      <SwipeActions
        onNope={() => handleButtonSwipe('left')}
        onSuperLike={() => handleButtonSwipe('up')}
        onLike={() => handleButtonSwipe('right')}
        onUndo={undoSwipe}
        canUndo={swipeHistory.length > 0}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  logo: {
    ...typography.h2,
    color: colors.primary,
    fontWeight: '800',
    letterSpacing: -1,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: spacing.xl,
    padding: spacing.md,
  },
});

