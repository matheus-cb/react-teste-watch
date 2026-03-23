import { useQuery } from '@tanstack/react-query';
import { SportPage } from '../sdui/types';
import { fetchShelves } from '../api/shelves';
import { parseShelves } from '../sdui/parser';
import { ENV } from '../config/env';
import { MOCK_PAGE_4 } from '../sdui/mockData';

export function useShelves(page: SportPage) {
  return useQuery({
    queryKey: ['shelves', page],
    queryFn: async () => {
      // MOCK: alterar ENV.useMock para true em src/config/env.ts
      if (ENV.useMock && page === 4) {
        return MOCK_PAGE_4;
      }
      const data = await fetchShelves(page);
      return parseShelves(data);
    },
    retry: 3,
    staleTime: 5 * 60 * 1000,
  });
}
