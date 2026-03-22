import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Icon } from '../../design-system/components/atoms';
import { colors, spacing } from '../../design-system/tokens';

interface AppBarProps {
  title: string;
  onMenuPress: () => void;
}

export function AppBar({ title, onMenuPress }: AppBarProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.sideColumn} onPress={onMenuPress}>
        <Icon variant="hamburger" size={24} />
      </TouchableOpacity>
      <View style={styles.center}>
        <Text variant="heading-lg" style={styles.title}>{title}</Text>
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
    backgroundColor: colors.neutral.bg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.surface,
    paddingHorizontal: spacing.md,
  },
  sideColumn: {
    width: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
});
