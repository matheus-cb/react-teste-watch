import React from 'react';
import {
  ShelfLayout,
  ItemDomain,
  RegistryKey,
  CardVariant,
  CardProps,
  ResolvedComponent,
} from './types';
import { ContentCard } from '../components/molecules/ContentCard';
import { CollectionCard } from '../components/molecules/CollectionCard';
import { TeamCard } from '../components/molecules/TeamCard';
import { NewsCard } from '../components/molecules/NewsCard';
import { GenericCard } from '../components/molecules/GenericCard';

type RegistryEntry = {
  Component: React.ComponentType<CardProps>;
  variant: CardVariant;
};

const VALID_LAYOUTS: ReadonlySet<string> = new Set<ShelfLayout>([
  'Banner',
  'Carousel',
  'List',
]);

const LAYOUT_TO_VARIANT: Record<ShelfLayout, CardVariant> = {
  Banner: 'banner',
  Carousel: 'carousel',
  List: 'list',
};

// 12 combinações obrigatórias — TypeScript garante cobertura em compile-time
const registry: Record<RegistryKey, RegistryEntry> = {
  Banner_Content:       { Component: ContentCard,    variant: 'banner' },
  Banner_Collection:    { Component: CollectionCard,  variant: 'banner' },
  Banner_Team:          { Component: TeamCard,        variant: 'banner' },
  Banner_News:          { Component: NewsCard,        variant: 'banner' },
  Carousel_Content:     { Component: ContentCard,    variant: 'carousel' },
  Carousel_Collection:  { Component: CollectionCard,  variant: 'carousel' },
  Carousel_Team:        { Component: TeamCard,        variant: 'carousel' },
  Carousel_News:        { Component: NewsCard,        variant: 'carousel' },
  List_Content:         { Component: ContentCard,    variant: 'list' },
  List_Collection:      { Component: CollectionCard,  variant: 'list' },
  List_Team:            { Component: TeamCard,        variant: 'list' },
  List_News:            { Component: NewsCard,        variant: 'list' },
};

/**
 * Resolve qual componente renderizar para uma combinação layout × domain.
 * - Layout desconhecido → null (HomeScreen filtra a shelf)
 * - Domain desconhecido → GenericCard como fallback
 * - Chamado EXCLUSIVAMENTE pela HomeScreen
 */
export function resolveComponent(
  layout: ShelfLayout,
  domain: ItemDomain,
): ResolvedComponent {
  if (!VALID_LAYOUTS.has(layout)) {
    return null;
  }

  const key = `${layout}_${domain}` as RegistryKey;
  const entry = registry[key];

  if (entry) {
    return entry;
  }

  // Domain desconhecido — fallback para GenericCard
  return {
    Component: GenericCard,
    variant: LAYOUT_TO_VARIANT[layout],
  };
}
