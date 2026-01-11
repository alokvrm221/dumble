import React from 'react';
import { View, StyleSheet } from 'react-native';
import { IconButton } from '../common';
import { colors, spacing } from '../../theme';

interface SwipeActionsProps {
  onNope: () => void;
  onSuperLike: () => void;
  onLike: () => void;
  onUndo?: () => void;
  canUndo?: boolean;
}

export const SwipeActions: React.FC<SwipeActionsProps> = ({
  onNope,
  onSuperLike,
  onLike,
  onUndo,
  canUndo = false,
}) => {
  return (
    <View style={styles.container}>
      {onUndo && (
        <IconButton
          name="arrow-undo"
          onPress={onUndo}
          size="small"
          variant="outline"
          color={colors.primary}
          disabled={!canUndo}
        />
      )}
      <IconButton
        name="close"
        onPress={onNope}
        size="large"
        variant="outline"
        color={colors.error}
      />
      <IconButton
        name="star"
        onPress={onSuperLike}
        size="medium"
        variant="outline"
        color={colors.accentBlue}
      />
      <IconButton
        name="heart"
        onPress={onLike}
        size="large"
        variant="primary"
        color={colors.secondary}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
});

