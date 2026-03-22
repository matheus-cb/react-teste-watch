import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  ScrollView,
  Dimensions,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Shelf, ShelfItem } from '../../sdui/types';
import { Text } from '../../design-system/components/atoms';
import { colors, spacing } from '../../design-system/tokens';

interface ShelfContainerProps {
  shelf: Shelf;
  renderItem: (item: ShelfItem) => React.ReactNode;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function BannerShelf({ shelf, renderItem }: ShelfContainerProps) {
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemCount = shelf.items.length;

  // Auto-scroll every 4 seconds
  useEffect(() => {
    if (itemCount <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1 >= itemCount ? 0 : prev + 1;
        scrollRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [itemCount]);

  // Handle manual scroll
  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / SCREEN_WIDTH);
      setCurrentIndex(index);
    },
    [],
  );

  return (
    <View style={styles.container}>
      <Text variant="heading-lg" style={styles.title}>
        {shelf.title}
      </Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
      >
        {shelf.items.map((item) => (
          <View key={item.id} style={styles.slide}>
            {renderItem(item)}
          </View>
        ))}
      </ScrollView>
      {/* Pagination dots */}
      {itemCount > 1 && (
        <View style={styles.dotsContainer}>
          {shelf.items.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentIndex
                      ? colors.brand.accent
                      : colors.neutral.surface,
                },
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.neutral.bg },
  title: { padding: spacing.md },
  slide: { width: SCREEN_WIDTH },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  dot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: spacing.xs,
    marginHorizontal: spacing.xs / 2,
  },
});
