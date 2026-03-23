import { Shelf, ShelfItem, ShelfLayout, ItemDomain } from './types';

const VALID_LAYOUTS: ReadonlySet<string> = new Set<string>(['Banner', 'Carousel', 'List']);
const VALID_DOMAINS: ReadonlySet<string> = new Set<string>(['News', 'Content', 'Collection', 'Team']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseDomain(value: unknown): ItemDomain {
  if (typeof value === 'string' && VALID_DOMAINS.has(value)) {
    return value as ItemDomain;
  }
  return 'Content';
}

function parseId(value: unknown, index: number): number {
  if (typeof value === 'number' && !isNaN(value)) return value;
  return Date.now() + index + Math.floor(Math.random() * 100000);
}

function parseShelfItem(raw: unknown, index: number): ShelfItem | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = parseId(raw.id, index);
  const title = typeof raw.title === 'string' ? raw.title : '';
  const subtitle = typeof raw.subtitle === 'string' ? raw.subtitle : '';
  const imageUrl = typeof raw.image_url === 'string' ? raw.image_url : '';
  const domain = parseDomain(raw.domain);

  return {
    id,
    title,
    subtitle,
    image_url: imageUrl,
    domain,
  };
}

function parseShelf(raw: unknown): Shelf | null {
  if (!isRecord(raw)) {
    console.warn('[Parser] Shelf is not a valid object, skipping');
    return null;
  }

  const layout = typeof raw.layout === 'string' ? raw.layout : '';
  if (!VALID_LAYOUTS.has(layout)) {
    console.warn(`[Parser] Unknown layout "${layout}", skipping shelf`);
    return null;
  }

  const id = typeof raw.id === 'number' ? raw.id : 0;
  const position = typeof raw.position === 'number' ? raw.position : Infinity;
  const title = typeof raw.title === 'string' ? raw.title : '';
  const subtitle = typeof raw.subtitle === 'string' ? raw.subtitle : '';

  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  const items: ShelfItem[] = [];

  for (let i = 0; i < rawItems.length; i++) {
    const parsed = parseShelfItem(rawItems[i], i);
    if (parsed !== null) {
      items.push(parsed);
    }
  }

  return {
    id,
    position,
    title,
    subtitle,
    layout: layout as ShelfLayout,
    items,
  };
}

export function parseShelves(data: unknown): Shelf[] {
  try {
    if (!Array.isArray(data)) {
      console.warn('[Parser] Expected array, received', typeof data);
      return [];
    }

    const shelves: Shelf[] = [];

    for (const raw of data) {
      const shelf = parseShelf(raw);
      if (shelf !== null) {
        shelves.push(shelf);
      }
    }

    shelves.sort((a, b) => a.position - b.position);

    return shelves;
  } catch (error) {
    console.warn('[Parser] Unexpected error during parsing', error);
    return [];
  }
}
