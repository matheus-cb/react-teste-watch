import { Shelf, ShelfItem, ShelfLayout, ItemDomain } from './types';

const VALID_LAYOUTS: ReadonlySet<string> = new Set<string>(['Banner', 'Carousel', 'List']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseShelfItem(raw: unknown): ShelfItem | null {
  if (!isRecord(raw)) {
    return null;
  }

  const id = typeof raw.id === 'number' ? raw.id : 0;
  const title = typeof raw.title === 'string' ? raw.title : '';
  const subtitle = typeof raw.subtitle === 'string' ? raw.subtitle : '';
  const imageUrl = typeof raw.image_url === 'string' ? raw.image_url : '';
  const domain = typeof raw.domain === 'string' ? (raw.domain as ItemDomain) : ('Unknown' as ItemDomain);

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

  for (const rawItem of rawItems) {
    const parsed = parseShelfItem(rawItem);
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
