import React from 'react';

// Enums da API
export type ShelfLayout = 'Banner' | 'Carousel' | 'List';
export type ItemDomain = 'News' | 'Content' | 'Collection' | 'Team';

// 12 combinações geradas automaticamente pelo TypeScript
export type RegistryKey = `${ShelfLayout}_${ItemDomain}`;

// Variant que o card recebe para adaptar seu visual
export type CardVariant = 'banner' | 'carousel' | 'list';

// Item individual dentro de uma shelf
export interface ShelfItem {
  id: number;
  title: string;
  subtitle: string;
  image_url: string;
  domain: ItemDomain;
}

// Shelf completa retornada pela API
export interface Shelf {
  id: number;
  position: number;
  title: string;
  subtitle: string;
  layout: ShelfLayout;
  items: ShelfItem[];
}

// Contrato central — compartilhado por todos os cards e pelo registry
export interface CardProps {
  item: ShelfItem;
  variant: CardVariant;
  onLongPress?: () => void;
}

// Retorno do registry — null indica layout desconhecido
export type ResolvedComponent = {
  Component: React.ComponentType<CardProps>;
  variant: CardVariant;
} | null;

// Navegação por esporte
export type SportPage = 1 | 2 | 3 | 4;
