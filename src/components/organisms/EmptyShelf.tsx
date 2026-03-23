import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Shelf } from '../../sdui/types';
import { Text, Icon } from '../../design-system/components/atoms';
import { colors, spacing, radius, layout } from '../../design-system/tokens';

interface EmptyShelfProps {
  shelf: Shelf;
}

export function EmptyShelf({ shelf }: EmptyShelfProps) {
  return (
    <View style={styles.container}>
      <Text variant="label" style={styles.shelfTitle}>
        {shelf.title}
      </Text>
      <View style={styles.iconWrapper}>
        <Icon variant="trophy" size={40} color={colors.text.secondary} />
      </View>
      <Text variant="body-bold" style={styles.mainText}>
        Em breve
      </Text>
      <Text variant="caption" style={styles.subText}>
        Novos conteúdos chegando em breve
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.lg,
    marginHorizontal: layout.screenPadding,
    marginVertical: spacing.sm,
  },
  shelfTitle: {
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  iconWrapper: {
    marginBottom: spacing.sm,
  },
  mainText: {
    color: colors.text.primary,
  },
  subText: {
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
});
