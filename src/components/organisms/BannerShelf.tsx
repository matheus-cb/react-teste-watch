import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  ScrollView,
  Dimensions,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StyleSheet,
} from 'react-native';
import { Shelf, ShelfItem } from '../../sdui/types';
import { colors, spacing } from '../../design-system/tokens';

const DURATION_NORMAL = 300;

interface ShelfContainerProps {
  shelf: Shelf;
  renderItem: (item: ShelfItem) => React.ReactNode;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const BANNER_HEIGHT = SCREEN_HEIGHT * 0.55;

function PaginationDots({ count, currentIndex }: { count: number; currentIndex: number }) {
  const dotOpacities = useRef(
    Array.from({ length: count }, (_, i) => new Animated.Value(i === 0 ? 1 : 0.4))
  ).current;

  useEffect(() => {
    dotOpacities.forEach((opacity, i) => {
      Animated.timing(opacity, {
        toValue: i === currentIndex ? 1 : 0.4,
        duration: DURATION_NORMAL,
        useNativeDriver: true,
      }).start();
    });
  }, [currentIndex, dotOpacities]);

  return (
    <View style={styles.dotsContainer}>
      {dotOpacities.map((opacity, index) => (
        <Animated.View
          key={index}
          style={[
            styles.dot,
            {
              backgroundColor: colors.brand.accent,
              opacity,
            },
          ]}
        />
      ))}
    </View>
  );
}

export function BannerShelf({ shelf, renderItem }: ShelfContainerProps) {
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemCount = shelf.items.length;

  useEffect(() => {
    if (itemCount <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1 >= itemCount ? 0 : prev + 1;
        scrollRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [itemCount]);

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
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={styles.scrollView}
      >
        {shelf.items.map((item) => (
          <View key={item.id} style={styles.slide}>
            {renderItem(item)}
          </View>
        ))}
      </ScrollView>
      {itemCount > 1 && (
        <PaginationDots count={itemCount} currentIndex={currentIndex} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.bg,
  },
  scrollView: {
    height: BANNER_HEIGHT,
  },
  slide: {
    width: SCREEN_WIDTH,
    height: BANNER_HEIGHT,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: spacing.sm,
    gap: spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
