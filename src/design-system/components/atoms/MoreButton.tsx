import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from './Icon';
import { colors, spacing } from '../../tokens';

interface MoreButtonProps {
  size?: number;
  color?: string;
  // TODO: onPress — implementar menu de opções (share, save, report)
  onPress?: () => void;
}

export function MoreButton({
  size = 18,
  color = colors.text.secondary,
  onPress,
}: MoreButtonProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Icon variant="more" size={size} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
