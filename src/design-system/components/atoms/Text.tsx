import React from 'react';
import { Text as RNText, TextStyle, StyleProp } from 'react-native';
import { colors, typography } from '../../tokens';

type TextVariant = 'heading-lg' | 'body-md' | 'caption';

interface TextProps {
  variant: TextVariant;
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}

const variantStyles: Record<TextVariant, TextStyle> = {
  'heading-lg': {
    fontWeight: typography.heading.lg.fontWeight,
    fontSize: typography.heading.lg.fontSize,
    color: colors.text.primary,
  },
  'body-md': {
    fontWeight: typography.body.md.fontWeight,
    fontSize: typography.body.md.fontSize,
    color: colors.text.primary,
  },
  caption: {
    fontWeight: typography.caption.fontWeight,
    fontSize: typography.caption.fontSize,
    color: colors.text.secondary,
  },
};

export function Text({ variant, children, style, numberOfLines }: TextProps) {
  return (
    <RNText style={[variantStyles[variant], style]} numberOfLines={numberOfLines}>
      {children}
    </RNText>
  );
}
