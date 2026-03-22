import React from 'react';
import { ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { Shelf } from '../sdui/types';
import { colors } from '../design-system/tokens';

interface HomeTemplateProps {
  shelves: Shelf[];
  renderShelf: (shelf: Shelf) => React.ReactNode;
  onRefresh: () => void;
  refreshing: boolean;
}

export function HomeTemplate({ shelves, renderShelf, onRefresh, refreshing }: HomeTemplateProps) {
  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.brand.accent}
          colors={[colors.brand.accent]}
        />
      }
    >
      {shelves.map((shelf) => (
        <React.Fragment key={shelf.id}>
          {renderShelf(shelf)}
        </React.Fragment>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
});
