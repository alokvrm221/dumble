import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../../types';
import { colors, typography, spacing, borderRadius } from '../../theme';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  return (
    <View style={[styles.container, isOwn ? styles.ownContainer : styles.otherContainer]}>
      <View style={[styles.bubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
        <Text style={[styles.content, isOwn ? styles.ownContent : styles.otherContent]}>
          {message.content}
        </Text>
      </View>
      <Text style={[styles.time, isOwn ? styles.ownTime : styles.otherTime]}>
        {formatTime(message.timestamp)}
        {isOwn && (
          <Text style={styles.readStatus}>
            {message.read ? ' ✓✓' : ' ✓'}
          </Text>
        )}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
    maxWidth: '80%',
  },
  ownContainer: {
    alignSelf: 'flex-end',
  },
  otherContainer: {
    alignSelf: 'flex-start',
  },
  bubble: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  ownBubble: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    borderBottomRightRadius: borderRadius.sm,
  },
  otherBubble: {
    backgroundColor: colors.backgroundDark,
    borderRadius: borderRadius.lg,
    borderBottomLeftRadius: borderRadius.sm,
  },
  content: {
    ...typography.body,
  },
  ownContent: {
    color: colors.secondary,
  },
  otherContent: {
    color: colors.textPrimary,
  },
  time: {
    ...typography.captionSmall,
    marginTop: spacing.xs,
  },
  ownTime: {
    color: colors.textTertiary,
    textAlign: 'right',
  },
  otherTime: {
    color: colors.textTertiary,
    textAlign: 'left',
  },
  readStatus: {
    color: colors.accentBlue,
  },
});

