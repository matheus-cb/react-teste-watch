import { useState, useCallback } from 'react';
import { ShelfItem } from '../sdui/types';

export function useCuriosity() {
  const [selectedItem, setSelectedItem] = useState<ShelfItem | null>(null);

  const open = useCallback((item: ShelfItem) => {
    setSelectedItem(item);
  }, []);

  const close = useCallback(() => {
    setSelectedItem(null);
  }, []);

  return { selectedItem, open, close };
}
