import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { CardProps } from '../../sdui/types';
import { Text, Image } from '../../design-system/components/atoms';
import { colors, spacing, radius, typography } from '../../design-system/tokens';

function BannerContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.bannerContainer}>
      <Image
        source={item.image_url}
        width="100%"
        height="100%"
        style={styles.bannerImage}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.85)', 'rgba(0,0,0,0.97)']}
        locations={[0, 0.3, 0.65, 1]}
        style={styles.bannerGradient}
      />
      <View style={styles.bannerOverlay}>
        <Text variant="heading-lg" style={styles.bannerTitle}>
          {item.title}
        </Text>
        <TouchableOpacity style={styles.bannerButton}>
          <Text variant="body-md" style={styles.buttonText}>{'▶'}</Text>
          <Text variant="body-md" style={styles.buttonText}>Ver perfil</Text>
        </TouchableOpacity>
      </View>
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
      <Text variant="caption" style={styles.carouselTitle} numberOfLines={2}>
        {item.title}
      </Text>
      {item.subtitle ? (
        <Text variant="caption" style={styles.carouselSubtitle}>
          {item.subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function ListContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.listContainer}>
      <Image
        source={item.image_url}
        width={44}
        height={44}
        style={styles.circularImageSmall}
      />
      <View style={styles.listInfo}>
        <Text variant="body-md" style={styles.listTitle}>{item.title}</Text>
        <Text variant="caption" style={styles.listSubtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

export function TeamCard({ item, variant, onLongPress }: CardProps) {
  const content = (() => {
    switch (variant) {
      case 'banner':
        return <BannerContent item={item} />;
      case 'carousel':
        return <CarouselContent item={item} />;
      case 'list':
        return <ListContent item={item} />;
    }
  })();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onLongPress={onLongPress}
      style={variant === 'banner' ? { flex: 1 } : undefined}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  bannerImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  bannerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '65%',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
  },
  bannerTitle: {
    ...typography.heading.xl,
  },
  bannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.brand.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  buttonText: {
    color: colors.text.primary,
  },
  carouselContainer: {
    width: 100,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  circularImageLarge: {
    borderRadius: 40,
    backgroundColor: colors.neutral.surface,
  },
  carouselTitle: {
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  carouselSubtitle: {
    color: colors.text.secondary,
    textAlign: 'center',
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  circularImageSmall: {
    borderRadius: 22,
  },
  listInfo: {
    flex: 1,
    paddingLeft: spacing.sm,
  },
  listTitle: {
    fontWeight: '700',
  },
  listSubtitle: {
    color: colors.text.secondary,
  },
});
