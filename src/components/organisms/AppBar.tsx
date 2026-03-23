import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Icon } from '../../design-system/components/atoms';
import { colors, spacing, layout } from '../../design-system/tokens';

type SportIconVariant = 'football-sport' | 'basketball-sport' | 'f1-sport' | 'trophy';

interface AppBarProps {
  title: string;
  onMenuPress: () => void;
  sportIcon?: SportIconVariant;
}

export function AppBar({ title, onMenuPress, sportIcon }: AppBarProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.sideColumn} onPress={onMenuPress}>
        <Icon variant="hamburger" size={22} color={colors.text.primary} />
      </TouchableOpacity>
      <View style={styles.center}>
        <View style={styles.titleRow}>
          {sportIcon && (
            <Icon variant={sportIcon} size={24} color={colors.text.primary} />
          )}
          <Text variant="heading-lg" style={styles.title}>{title}</Text>
        </View>
      </View>
      <View style={styles.sideColumn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderBottomWidth: 1,
    paddingHorizontal: layout.screenPadding,
  },
  sideColumn: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    textAlign: 'center',
    color: colors.text.primary,
  },
});
