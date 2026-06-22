import React, { memo } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import type { ComponentSize } from '../../types/theme';
import { Text } from '../Text';

export interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: ComponentSize | 'xl';
  online?: boolean;
}

const sizeMap = { sm: 32, md: 40, lg: 48, xl: 64 };

/**
 * User avatar with image or initials fallback.
 */
export const Avatar = memo(function Avatar({
  source,
  name,
  size = 'md',
  online,
}: AvatarProps) {
  const theme = useTheme();
  const dimension = sizeMap[size];
  const initials = name
    ?.split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View style={{ width: dimension, height: dimension }}>
      {source ? (
        <Image
          source={source}
          style={[
            styles.image,
            { width: dimension, height: dimension, borderRadius: dimension / 2 },
          ]}
          accessibilityLabel={name ? `${name} avatar` : 'Avatar'}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
              backgroundColor: theme.colors.secondary,
            },
          ]}>
          <Text variant="label" style={{ fontSize: dimension * 0.35 }}>
            {initials ?? '?'}
          </Text>
        </View>
      )}
      {online !== undefined ? (
        <View
          style={[
            styles.status,
            {
              backgroundColor: online ? theme.colors.success : theme.colors.mutedForeground,
              borderColor: theme.colors.card,
            },
          ]}
        />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  image: { resizeMode: 'cover' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
  },
});
