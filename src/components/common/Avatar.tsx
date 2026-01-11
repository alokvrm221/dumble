import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius } from '../../theme';

interface AvatarProps {
  uri: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  showBorder?: boolean;
  online?: boolean;
  style?: ViewStyle;
}

const sizeMap = {
  small: 40,
  medium: 56,
  large: 80,
  xlarge: 120,
};

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  size = 'medium',
  showBorder = false,
  online,
  style,
}) => {
  const dimension = sizeMap[size];

  return (
    <View style={[styles.container, style]}>
      <Image
        source={{ uri }}
        style={[
          styles.image,
          {
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
          },
          showBorder && styles.border,
        ]}
      />
      {online !== undefined && (
        <View
          style={[
            styles.onlineIndicator,
            {
              backgroundColor: online ? colors.success : colors.textTertiary,
              width: dimension * 0.25,
              height: dimension * 0.25,
              borderRadius: dimension * 0.125,
              right: 0,
              bottom: 0,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: colors.backgroundDark,
  },
  border: {
    borderWidth: 3,
    borderColor: colors.primary,
  },
  onlineIndicator: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: colors.background,
  },
});

