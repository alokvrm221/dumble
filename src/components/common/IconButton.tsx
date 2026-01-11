import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadows, borderRadius } from '../../theme';

interface IconButtonProps {
  name: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  color?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

const buttonSizes = {
  small: 40,
  medium: 56,
  large: 72,
};

const iconSizes = {
  small: 20,
  medium: 28,
  large: 36,
};

export const IconButton: React.FC<IconButtonProps> = ({
  name,
  onPress,
  size = 'medium',
  variant = 'primary',
  color,
  disabled = false,
  style,
}) => {
  const buttonSize = buttonSizes[size];
  const iconSize = iconSizes[size];

  const getIconColor = () => {
    if (color) return color;
    switch (variant) {
      case 'primary':
        return colors.secondary;
      case 'secondary':
        return colors.textLight;
      case 'outline':
      case 'ghost':
        return colors.primary;
      default:
        return colors.secondary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        styles[variant],
        {
          width: buttonSize,
          height: buttonSize,
          borderRadius: buttonSize / 2,
        },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Ionicons name={name} size={iconSize} color={getIconColor()} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },

  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  outline: {
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
    ...shadows.sm,
  },

  disabled: {
    opacity: 0.5,
  },
});

