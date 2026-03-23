import React, { useCallback, useEffect, useRef } from 'react';
import { View, ScrollView, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { TabParamList } from '../navigation/TabNavigator';
import { useShelves } from '../hooks/useShelves';
// TODO: AI Feature — reativar quando cota Gemini estiver disponível
// import { useCuriosity } from '../hooks/useCuriosity';
import { resolveComponent } from '../sdui/registry';
// TODO: AI Feature — reativar quando cota Gemini estiver disponível
// import { CuriositySheet } from '../components/ai/CuriositySheet';
import { BannerShelf, CarouselShelf, ListShelf, EmptyShelf } from '../components/organisms';
import { HomeTemplate } from '../templates/HomeTemplate';
import { Text, Skeleton } from '../design-system/components/atoms';
import { colors, spacing, radius, layout } from '../design-system/tokens';
import { Shelf, ShelfItem, ShelfLayout, SportPage } from '../sdui/types';
import { useToastContext } from '../design-system/theme/ToastProvider';

const DURATION_SLOW = 500;

type HomeScreenRoute = RouteProp<TabParamList, 'Football'>;

const KNOWN_LAYOUTS: ShelfLayout[] = ['Banner', 'Carousel', 'List'];

function resolveContainer(layout: ShelfLayout) {
  switch (layout) {
    case 'Banner':
      return BannerShelf;
    case 'Carousel':
      return CarouselShelf;
    case 'List':
      return ListShelf;
  }
}

export function HomeScreen() {
  const route = useRoute<HomeScreenRoute>();
  const page = route.params.page as SportPage;
  const { data, isLoading, isError, refetch, isFetching } = useShelves(page);
  // TODO: AI Feature — reativar quando cota Gemini estiver disponível
  // const { selectedItem, open: openCuriosity, close: closeCuriosity } = useCuriosity();
  const { showError } = useToastContext();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (data && data.length > 0) {
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: DURATION_SLOW,
        useNativeDriver: true,
      }).start();
    }
  }, [data, fadeAnim]);

  useEffect(() => {
    if (isError) {
      showError('Não foi possível carregar o conteúdo. Tente novamente.');
    }
  }, [isError, showError]);

  const renderShelf = useCallback((shelf: Shelf): React.ReactNode => {
    if (shelf.items.length === 0) {
      return <EmptyShelf shelf={shelf} />;
    }

    const Container = resolveContainer(shelf.layout);

    const renderItem = (item: ShelfItem): React.ReactNode => {
      const resolved = resolveComponent(shelf.layout, item.domain);
      if (!resolved) return null;
      const { Component, variant } = resolved;
      // TODO: AI Feature — reativar quando cota Gemini estiver disponível
      // onLongPress={() => openCuriosity(item)}
      return (
        <Component
          key={item.id}
          item={item}
          variant={variant}
        />
      );
    };

    return <Container shelf={shelf} renderItem={renderItem} />;
  }, []);

  if (isLoading) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.loadingContent}>
        <Skeleton width={350} height={200} borderRadius={radius.md} />
        <Skeleton width={350} height={200} borderRadius={radius.md} />
        <Skeleton width={350} height={200} borderRadius={radius.md} />
      </ScrollView>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <Text variant="body-md" style={styles.errorText}>Erro ao carregar conteúdo</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => refetch()}>
          <Text variant="body-md" style={styles.retryText}>Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const validShelves = (data ?? []).filter((s) => KNOWN_LAYOUTS.includes(s.layout));

  if (validShelves.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text variant="body-md" style={styles.emptyText}>Nenhum conteúdo disponível</Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.fadeContainer, { opacity: fadeAnim }]}>
      <HomeTemplate
        shelves={validShelves}
        renderShelf={renderShelf}
        onRefresh={refetch}
        refreshing={isFetching && !isLoading}
      />
      {/* TODO: AI Feature — reativar quando cota Gemini estiver disponível */}
      {/* <CuriositySheet item={selectedItem} onClose={closeCuriosity} /> */}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  fadeContainer: {
    flex: 1,
  },
  loadingContent: {
    padding: layout.screenPadding,
    gap: spacing.md,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral.bg,
  },
  errorText: {
    color: colors.text.secondary,
  },
  retryButton: {
    backgroundColor: colors.brand.primary,
    padding: spacing.sm,
    borderRadius: radius.md,
    marginTop: spacing.md,
  },
  retryText: {
    color: colors.text.primary,
  },
  emptyText: {
    color: colors.text.secondary,
  },
});
