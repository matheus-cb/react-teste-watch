import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Shelf, ShelfItem } from '../../sdui/types';
import { Text } from '../../design-system/components/atoms';
import { colors, spacing, layout } from '../../design-system/tokens';

interface ShelfContainerProps {
  shelf: Shelf;
  renderItem: (item: ShelfItem) => React.ReactNode;
}

export function ListShelf({ shelf, renderItem }: ShelfContainerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text variant="heading-lg" style={styles.title}>
          {shelf.title}
        </Text>
        {shelf.subtitle ? (
          <Text variant="caption" style={styles.subtitle}>
            {shelf.subtitle}
          </Text>
        ) : null}
      </View>
      <FlatList
        scrollEnabled={false}
        data={shelf.items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <>{renderItem(item)}</>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.bg,
    paddingBottom: spacing.md,
  },
  titleWrapper: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    textTransform: 'uppercase',
    color: colors.text.primary,
  },
  subtitle: {
    color: colors.text.secondary,
    marginTop: spacing.sm,
  },
  separator: {
    height: 1,
    backgroundColor: colors.neutral.surface,
    marginHorizontal: layout.screenPadding,
  },
  listContent: {
    paddingHorizontal: layout.screenPadding,
  },
});
