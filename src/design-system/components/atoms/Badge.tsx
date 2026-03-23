import React from 'react';
import { View, Text as RNText } from 'react-native';
import { colors, spacing, radius, typography } from '../../tokens';

type BadgeVariant = 'live' | 'default';

interface BadgeProps {
  label: string;
  variant: BadgeVariant;
}

export function Badge({ label, variant }: BadgeProps) {
  const isLive = variant === 'live';

  return (
    <View
      style={{
        backgroundColor: isLive ? colors.brand.accent : colors.neutral.surface,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: radius.sm,
        alignSelf: 'flex-start',
      }}
    >
      <RNText
        style={{
          color: colors.text.primary,
          fontFamily: typography.label.fontFamily,
          fontSize: typography.label.fontSize,
          lineHeight: typography.label.lineHeight,
          letterSpacing: typography.label.letterSpacing,
          textTransform: isLive ? 'uppercase' : 'none',
        }}
      >
        {label}
      </RNText>
    </View>
  );
}
