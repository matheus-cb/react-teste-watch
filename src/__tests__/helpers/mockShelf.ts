import { Shelf, ShelfItem, ShelfLayout, ItemDomain } from '../../sdui/types';

export function makeMockItem(overrides: Partial<ShelfItem> = {}): ShelfItem {
  return {
    id: Math.floor(Math.random() * 10000),
    title: 'Mock Title',
    subtitle: 'Mock Subtitle',
    image_url: 'https://example.com/image.jpg',
    domain: 'Content',
    ...overrides,
  };
}

export function makeMockShelf(overrides: Partial<Shelf> = {}): Shelf {
  return {
    id: Math.floor(Math.random() * 10000),
    position: 0,
    title: 'Mock Shelf',
    subtitle: 'Mock subtitle',
    layout: 'Carousel',
    items: [makeMockItem()],
    ...overrides,
  };
}

export function makeEmptyShelf(layout: ShelfLayout = 'Carousel'): Shelf {
  return makeMockShelf({ items: [], layout });
}

export const ALL_LAYOUTS: ShelfLayout[] = ['Banner', 'Carousel', 'List'];
export const ALL_DOMAINS: ItemDomain[] = ['Content', 'Collection', 'Team', 'News'];
