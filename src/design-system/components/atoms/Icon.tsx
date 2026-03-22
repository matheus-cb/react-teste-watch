import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import { colors } from '../../tokens';

type IconVariant = 'hamburger' | 'close' | 'basketball' | 'soccer' | 'f1';

interface IconProps {
  variant: IconVariant;
  size?: number;
  color?: string;
}

const ICON_MAP: Record<IconVariant, string> = {
  hamburger: '\u2630',
  close: '\u2715',
  soccer: '\u26BD',
  basketball: '\uD83C\uDFC0',
  f1: '\uD83C\uDFCE\uFE0F',
};

export function Icon({ variant, size = 24, color = colors.text.primary }: IconProps) {
  return (
    <RNText style={[styles.icon, { fontSize: size, color }]}>
      {ICON_MAP[variant]}
    </RNText>
  );
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});
