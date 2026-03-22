import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CardProps } from '../../sdui/types';
import { Text, Image, Pressable } from '../../design-system/components/atoms';
import { colors, spacing, radius } from '../../design-system/tokens';

function BannerContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.bannerContainer}>
      <Image source={item.image_url} width={300} height={200} />
      <Text variant="heading-lg" style={styles.centeredText}>{item.title}</Text>
      <Pressable>
        <View style={styles.bannerButton}>
          <Text variant="body-md" style={styles.buttonText}>{item.subtitle}</Text>
        </View>
      </Pressable>
    </View>
  );
}

function CarouselContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.carouselContainer}>
      <Image
        source={item.image_url}
        width={80}
        height={80}
        style={styles.circularImageLarge}
      />
      <Text variant="body-md" style={styles.carouselTitle}>{item.title}</Text>
    </View>
  );
}

function ListContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.listContainer}>
      <Image
        source={item.image_url}
        width={40}
        height={40}
        style={styles.circularImageSmall}
      />
      <View style={styles.listInfo}>
        <Text variant="body-md">{item.title}</Text>
        <Text variant="caption" style={styles.secondaryText}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

export function TeamCard({ item, variant }: CardProps) {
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
    padding: spacing.sm,
  },
  centeredText: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  bannerButton: {
    backgroundColor: colors.brand.primary,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonText: {
    color: colors.text.primary,
  },
  carouselContainer: {
    width: 120,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
  },
  circularImageLarge: {
    borderRadius: 40,
  },
  carouselTitle: {
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  circularImageSmall: {
    borderRadius: 20,
  },
  listInfo: {
    flex: 1,
    paddingLeft: spacing.sm,
  },
  secondaryText: {
    color: colors.text.secondary,
  },
});
