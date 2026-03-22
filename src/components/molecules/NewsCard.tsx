import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CardProps } from '../../sdui/types';
import { Text, Image, Pressable } from '../../design-system/components/atoms';
import { colors, spacing, radius } from '../../design-system/tokens';

function BannerContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.bannerContainer}>
      <Image source={item.image_url} width={300} height={200} />
      <View style={styles.bannerOverlay}>
        <Text variant="heading-lg">{item.title}</Text>
      </View>
      <Pressable>
        <View style={styles.bannerButton}>
          <Text variant="body-md" style={styles.buttonText}>Ler mais</Text>
        </View>
      </Pressable>
    </View>
  );
}

function CarouselContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.carouselContainer}>
      <Image source={item.image_url} width={160} height={100} />
      <View style={styles.carouselInfo}>
        <Text variant="body-md">{item.title}</Text>
        <Text variant="caption" style={styles.secondaryText}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

function ListContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.listContainer}>
      <Image source={item.image_url} width={80} height={60} />
      <View style={styles.listInfo}>
        <Text variant="caption" style={styles.secondaryText}>{item.subtitle}</Text>
        <Text variant="body-md">{item.title}</Text>
      </View>
    </View>
  );
}

export function NewsCard({ item, variant }: CardProps) {
  switch (variant) {
    case 'banner':
      return <BannerContent item={item} />;
    case 'carousel':
      return <CarouselContent item={item} />;
    case 'list':
      return <ListContent item={item} />;
  }
}

const styles = StyleSheet.create({
  bannerContainer: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bannerButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    margin: spacing.sm,
  },
  buttonText: {
    color: colors.text.primary,
  },
  carouselContainer: {
    width: 160,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  carouselInfo: {
    padding: spacing.sm,
  },
  listContainer: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  listInfo: {
    flex: 1,
    paddingLeft: spacing.sm,
    justifyContent: 'center',
  },
  secondaryText: {
    color: colors.text.secondary,
  },
});
