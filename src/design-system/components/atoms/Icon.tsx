import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../tokens';

type IconVariant =
  | 'hamburger'
  | 'close'
  | 'soccer'
  | 'basketball'
  | 'f1'
  | 'play'
  | 'chevron-right'
  | 'headphones'
  | 'trophy'
  | 'football-sport'
  | 'basketball-sport'
  | 'f1-sport'
  | 'more';

interface IconProps {
  variant: IconVariant;
  size?: number;
  color?: string;
}

const ICON_MAP: Record<IconVariant, React.ComponentProps<typeof Ionicons>['name']> = {
  hamburger: 'menu',
  close: 'close',
  soccer: 'football',
  basketball: 'basketball',
  f1: 'speedometer',
  play: 'play',
  'chevron-right': 'chevron-forward',
  headphones: 'headset',
  trophy: 'trophy',
  'football-sport': 'football-outline',
  'basketball-sport': 'basketball-outline',
  'f1-sport': 'speedometer-outline',
  more: 'ellipsis-horizontal',
};

export function Icon({ variant, size = 24, color = colors.text.primary }: IconProps) {
  const iconName = ICON_MAP[variant];
  if (!iconName) return null;
  return <Ionicons name={iconName} size={size} color={color} />;
}
