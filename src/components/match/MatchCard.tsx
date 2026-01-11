import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Match } from '../../types';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface MatchCardProps {
  match: Match;
  onPress: () => void;
}

const getTimeRemaining = (expiresAt?: Date): string | null => {
  if (!expiresAt) return null;
  
  const now = new Date();
  const diff = expiresAt.getTime() - now.getTime();
  
  if (diff <= 0) return 'Expired';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

export const MatchCard: React.FC<MatchCardProps> = ({ match, onPress }) => {
  const timeRemaining = getTimeRemaining(match.expiresAt);
  const { user } = match;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: user.images[0] }} style={styles.image} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.gradient}
      />
      
      {match.isNew && (
        <View style={styles.newBadge}>
          <Text style={styles.newBadgeText}>NEW</Text>
        </View>
      )}
      
      {timeRemaining && !match.hasMessaged && (
        <View style={styles.timerBadge}>
          <Text style={styles.timerText}>⏰ {timeRemaining}</Text>
        </View>
      )}
      
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}, {user.age}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 110,
    height: 150,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  newBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  newBadgeText: {
    ...typography.captionSmall,
    fontWeight: '700',
    color: colors.secondary,
  },
  timerBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  timerText: {
    ...typography.captionSmall,
    color: colors.textLight,
  },
  info: {
    position: 'absolute',
    bottom: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
  },
  name: {
    ...typography.labelSmall,
    color: colors.textLight,
    fontWeight: '600',
  },
});

