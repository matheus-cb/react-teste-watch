import React from 'react';
import { Text as RNText, TextStyle, StyleProp } from 'react-native';
import { colors, typography } from '../../tokens';

type TextVariant = 'heading-xl' | 'heading-lg' | 'heading-md' | 'body-md' | 'body-bold' | 'caption' | 'label';

interface TextProps {
  variant: TextVariant;
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
}

const variantStyles: Record<TextVariant, TextStyle> = {
  'heading-xl': {
    fontFamily: typography.heading.xl.fontFamily,
    fontSize: typography.heading.xl.fontSize,
    lineHeight: typography.heading.xl.lineHeight,
    letterSpacing: typography.heading.xl.letterSpacing,
    color: colors.text.primary,
  },
  'heading-lg': {
    fontFamily: typography.heading.lg.fontFamily,
    fontSize: typography.heading.lg.fontSize,
    lineHeight: typography.heading.lg.lineHeight,
    letterSpacing: typography.heading.lg.letterSpacing,
    color: colors.text.primary,
  },
  'heading-md': {
    fontFamily: typography.heading.md.fontFamily,
    fontSize: typography.heading.md.fontSize,
    lineHeight: typography.heading.md.lineHeight,
    letterSpacing: typography.heading.md.letterSpacing,
    color: colors.text.primary,
  },
  'body-md': {
    fontFamily: typography.body.md.fontFamily,
    fontSize: typography.body.md.fontSize,
    lineHeight: typography.body.md.lineHeight,
    letterSpacing: typography.body.md.letterSpacing,
    color: colors.text.primary,
  },
  'body-bold': {
    fontFamily: typography.body.bold.fontFamily,
    fontSize: typography.body.bold.fontSize,
    lineHeight: typography.body.bold.lineHeight,
    letterSpacing: typography.body.bold.letterSpacing,
    color: colors.text.primary,
  },
  caption: {
    fontFamily: typography.caption.fontFamily,
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
    letterSpacing: typography.caption.letterSpacing,
    color: colors.text.secondary,
  },
  label: {
    fontFamily: typography.label.fontFamily,
    fontSize: typography.label.fontSize,
    lineHeight: typography.label.lineHeight,
    letterSpacing: typography.label.letterSpacing,
    textTransform: typography.label.textTransform,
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
