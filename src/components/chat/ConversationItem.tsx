import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Conversation } from '../../types';
import { Avatar } from '../common';
import { colors, typography, spacing } from '../../theme';

interface ConversationItemProps {
  conversation: Conversation;
  onPress: () => void;
}

const formatDate = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return date.toLocaleDateString([], { weekday: 'short' });
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
};

export const ConversationItem: React.FC<ConversationItemProps> = ({
  conversation,
  onPress,
}) => {
  const { match, lastMessage, unreadCount } = conversation;
  const { user } = match;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Avatar uri={user.images[0]} size="medium" online />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{user.name}</Text>
          {lastMessage && (
            <Text style={styles.time}>{formatDate(lastMessage.timestamp)}</Text>
          )}
        </View>
        
        {lastMessage ? (
          <Text
            style={[styles.message, unreadCount > 0 && styles.unreadMessage]}
            numberOfLines={1}
          >
            {lastMessage.senderId === 'current' ? 'You: ' : ''}
            {lastMessage.content}
          </Text>
        ) : (
          <Text style={styles.placeholder}>Start a conversation!</Text>
        )}
      </View>
      
      {unreadCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  name: {
    ...typography.label,
    color: colors.textPrimary,
  },
  time: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  message: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  unreadMessage: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  placeholder: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  badge: {
    backgroundColor: colors.primary,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  badgeText: {
    ...typography.captionSmall,
    color: colors.secondary,
    fontWeight: '700',
  },
});

