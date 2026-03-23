import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { CardProps } from '../../sdui/types';
import { Text, Image, MoreButton } from '../../design-system/components/atoms';
import { colors, spacing, radius } from '../../design-system/tokens';

export function GenericCard({ item, onLongPress }: CardProps) {
  return (
    <TouchableOpacity activeOpacity={0.8} onLongPress={onLongPress}>
      <View style={styles.container}>
        <Image source={item.image_url} width={300} height={120} />
        <View style={styles.footer}>
          <Text variant="body-md" style={styles.title}>{item.title}</Text>
          <MoreButton />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    overflow: 'hidden',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
  },
  title: {},
});
