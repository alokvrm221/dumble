import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Match } from '../../types';
import { MatchCard } from './MatchCard';
import { colors, typography, spacing } from '../../theme';

interface MatchListProps {
  matches: Match[];
  onMatchPress: (match: Match) => void;
}

export const MatchList: React.FC<MatchListProps> = ({ matches, onMatchPress }) => {
  const newMatches = matches.filter((m) => !m.hasMessaged);

  if (newMatches.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New Matches</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{newMatches.length}</Text>
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {newMatches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            onPress={() => onMatchPress(match)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  countBadge: {
    backgroundColor: colors.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    ...typography.labelSmall,
    color: colors.secondary,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
});

