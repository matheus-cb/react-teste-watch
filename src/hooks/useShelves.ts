import { useQuery } from '@tanstack/react-query';
import { SportPage } from '../sdui/types';
import { fetchShelves } from '../api/shelves';
import { parseShelves } from '../sdui/parser';

export function useShelves(page: SportPage) {
  return useQuery({
    queryKey: ['shelves', page],
    queryFn: async () => {
      const data = await fetchShelves(page);
      return parseShelves(data);
    },
    retry: 3,
    staleTime: 5 * 60 * 1000,
  });
}
