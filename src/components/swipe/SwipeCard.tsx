import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { UserProfile, SwipeDirection } from '../../types';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';
import { Badge } from '../common';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;
const SWIPE_OUT_DURATION = 250;

interface SwipeCardProps {
  profile: UserProfile;
  onSwipe: (direction: SwipeDirection) => void;
  isFirst: boolean;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ profile, onSwipe, isFirst }) => {
  const position = useRef(new Animated.ValueXY()).current;
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });

  const likeOpacity = position.x.interpolate({
    inputRange: [0, SCREEN_WIDTH / 4],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 4, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const superLikeOpacity = position.y.interpolate({
    inputRange: [-SCREEN_HEIGHT / 6, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const swipeOut = (direction: SwipeDirection) => {
    const x = direction === 'right' ? SCREEN_WIDTH * 1.5 : direction === 'left' ? -SCREEN_WIDTH * 1.5 : 0;
    const y = direction === 'up' ? -SCREEN_HEIGHT : 0;
    
    Animated.timing(position, {
      toValue: { x, y },
      duration: SWIPE_OUT_DURATION,
      useNativeDriver: false,
    }).start(() => {
      onSwipe(direction);
      position.setValue({ x: 0, y: 0 });
    });
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isFirst,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          swipeOut('right');
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          swipeOut('left');
        } else if (gesture.dy < -SWIPE_THRESHOLD) {
          swipeOut('up');
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const handleImageTap = (side: 'left' | 'right') => {
    if (side === 'left' && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    } else if (side === 'right' && currentImageIndex < profile.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const cardStyle = isFirst
    ? {
        transform: [{ rotate }, ...position.getTranslateTransform()],
      }
    : { transform: [{ scale: 0.95 }], top: 10 };

  return (
    <Animated.View
      style={[styles.card, cardStyle]}
      {...(isFirst ? panResponder.panHandlers : {})}
    >
      <Image
        source={{ uri: profile.images[currentImageIndex] }}
        style={styles.image}
      />

      {/* Image indicators */}
      <View style={styles.imageIndicators}>
        {profile.images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              index === currentImageIndex && styles.indicatorActive,
            ]}
          />
        ))}
      </View>

      {/* Tap zones for image navigation */}
      <View style={styles.tapZones}>
        <View style={styles.tapZone} onTouchEnd={() => handleImageTap('left')} />
        <View style={styles.tapZone} onTouchEnd={() => handleImageTap('right')} />
      </View>

      {/* Swipe labels */}
      {isFirst && (
        <>
          <Animated.View style={[styles.labelContainer, styles.likeLabel, { opacity: likeOpacity }]}>
            <Text style={styles.labelText}>LIKE</Text>
          </Animated.View>
          <Animated.View style={[styles.labelContainer, styles.nopeLabel, { opacity: nopeOpacity }]}>
            <Text style={[styles.labelText, styles.nopeLabelText]}>NOPE</Text>
          </Animated.View>
          <Animated.View style={[styles.labelContainer, styles.superLikeLabel, { opacity: superLikeOpacity }]}>
            <Text style={[styles.labelText, styles.superLikeLabelText]}>SUPER LIKE</Text>
          </Animated.View>
        </>
      )}

      {/* Gradient overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      />

      {/* Profile info */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}, {profile.age}</Text>
          {profile.verified && (
            <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
          )}
        </View>
        <Text style={styles.occupation}>
          {profile.occupation}{profile.company ? ` at ${profile.company}` : ''}
        </Text>
        <View style={styles.locationRow}>
          <Ionicons name="location" size={16} color={colors.textLight} />
          <Text style={styles.distance}>{profile.distance} km away</Text>
        </View>
        <View style={styles.interests}>
          {profile.interests.slice(0, 4).map((interest, index) => (
            <Badge key={index} label={interest} variant="primary" size="small" style={styles.interestBadge} />
          ))}
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH - spacing.lg * 2,
    height: SCREEN_HEIGHT * 0.7,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    backgroundColor: colors.backgroundDark,
    ...shadows.xl,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageIndicators: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    gap: spacing.xs,
  },
  indicator: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderRadius: 2,
  },
  indicatorActive: {
    backgroundColor: colors.textLight,
  },
  tapZones: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
    flexDirection: 'row',
  },
  tapZone: {
    flex: 1,
  },
  labelContainer: {
    position: 'absolute',
    top: 60,
    padding: spacing.md,
    borderWidth: 4,
    borderRadius: borderRadius.md,
  },
  likeLabel: {
    right: 20,
    borderColor: colors.success,
    transform: [{ rotate: '15deg' }],
  },
  nopeLabel: {
    left: 20,
    borderColor: colors.error,
    transform: [{ rotate: '-15deg' }],
  },
  superLikeLabel: {
    alignSelf: 'center',
    left: '25%',
    borderColor: colors.accentBlue,
  },
  labelText: {
    ...typography.h3,
    color: colors.success,
    fontWeight: '800',
  },
  nopeLabelText: {
    color: colors.error,
  },
  superLikeLabelText: {
    color: colors.accentBlue,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  info: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    ...typography.h2,
    color: colors.textLight,
  },
  occupation: {
    ...typography.body,
    color: colors.textLight,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  distance: {
    ...typography.bodySmall,
    color: colors.textLight,
    opacity: 0.8,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  interestBadge: {
    opacity: 0.9,
  },
});

