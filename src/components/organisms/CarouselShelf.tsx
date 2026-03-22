import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Shelf, ShelfItem } from '../../sdui/types';
import { Text } from '../../design-system/components/atoms';
import { colors, spacing } from '../../design-system/tokens';

interface ShelfContainerProps {
  shelf: Shelf;
  renderItem: (item: ShelfItem) => React.ReactNode;
}

export function CarouselShelf({ shelf, renderItem }: ShelfContainerProps) {
  return (
    <View style={styles.container}>
      <Text variant="heading-lg" style={styles.title}>
        {shelf.title}
      </Text>
      {shelf.subtitle ? (
        <Text variant="caption" style={styles.subtitle}>
          {shelf.subtitle}
        </Text>
      ) : null}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={shelf.items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <>{renderItem(item)}</>}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.bg,
    paddingBottom: spacing.md,
  },
  title: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  subtitle: {
    paddingHorizontal: spacing.md,
    color: colors.text.secondary,
  },
  listContent: {
    paddingHorizontal: spacing.md,
  },
  itemSeparator: {
    width: spacing.sm,
  },
});
