import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CardProps } from '../../sdui/types';
import { Text, Image } from '../../design-system/components/atoms';
import { colors, spacing, radius } from '../../design-system/tokens';

export function GenericCard({ item }: CardProps) {
  return (
    <View style={styles.container}>
      <Image source={item.image_url} width={300} height={120} />
      <Text variant="body-md" style={styles.title}>{item.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    overflow: 'hidden',
  },
  title: {
    marginTop: spacing.sm,
  },
});
