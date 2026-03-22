import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Shelf } from '../../sdui/types';
import { Text } from '../../design-system/components/atoms';
import { colors, spacing } from '../../design-system/tokens';

interface EmptyShelfProps {
  shelf: Shelf;
}

export function EmptyShelf({ shelf }: EmptyShelfProps) {
  return (
    <View style={styles.container}>
      <Text variant="heading-lg">{shelf.title}</Text>
      <Text variant="body-md" style={styles.message}>
        Coming Soon
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.bg,
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  message: {
    color: colors.text.secondary,
    marginTop: spacing.sm,
  },
});
