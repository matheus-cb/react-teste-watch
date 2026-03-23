import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CardProps } from '../../sdui/types';
import { Text, Image, Badge, Icon, MoreButton } from '../../design-system/components/atoms';
import { colors, spacing, radius, button } from '../../design-system/tokens';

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
        <Text variant="heading-xl" style={styles.bannerTitle}>
          {item.title}
        </Text>
        <TouchableOpacity style={styles.bannerButton}>
          <Icon variant="play" size={16} color={colors.text.primary} />
          <Text variant="body-md" style={styles.buttonText}>Watch Now</Text>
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
        width={200}
        height={130}
        contentFit="cover"
        style={styles.carouselImage}
      />
      <View style={styles.carouselBadge}>
        <Badge label="LIVE NOW" variant="live" />
      </View>
      <View style={styles.carouselInfo}>
        <View style={styles.carouselRow}>
          <View style={styles.carouselText}>
            <Text variant="body-bold" numberOfLines={1}>{item.title}</Text>
            <Text variant="caption" style={styles.secondaryText} numberOfLines={1}>
              {item.subtitle}
            </Text>
          </View>
          <MoreButton />
        </View>
      </View>
    </View>
  );
}

function ListContent({ item }: Pick<CardProps, 'item'>) {
  return (
    <View style={styles.listContainer}>
      <Image source={item.image_url} width={151} height={85} borderRadius={radius.md} contentFit="cover" />
      <View style={styles.listInfo}>
        <Text variant="body-bold">{item.title}</Text>
        <Text variant="caption" style={styles.secondaryText}>{item.subtitle}</Text>
      </View>
      <MoreButton />
    </View>
  );
}

export function ContentCard({ item, variant, onLongPress }: CardProps) {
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
    bottom: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    alignItems: 'center',
    gap: spacing.lg,
  },
  bannerTitle: {
    color: colors.text.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  bannerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.brand.primary,
    borderRadius: radius.md,
    paddingVertical: button.paddingVertical,
    paddingHorizontal: button.paddingHorizontal,
    height: button.height,
    maxWidth: 171,
    width: '100%',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  buttonText: {
    color: colors.text.primary,
  },
  carouselContainer: {
    width: 200,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.neutral.surface,
  },
  carouselImage: {
    width: 200,
    height: 130,
  },
  carouselBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  carouselInfo: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.neutral.surface,
  },
  carouselRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  carouselText: {
    flex: 1,
    marginRight: spacing.xs,
  },
  listContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  listInfo: {
    flex: 1,
    minHeight: 85,
    justifyContent: 'center',
  },
  secondaryText: {
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
});
