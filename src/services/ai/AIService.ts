import { ShelfItem } from '../../sdui/types';

export interface CuriosityResult {
  text: string;
  source: string;
}

export interface AIProvider {
  generateCuriosity(item: ShelfItem): Promise<CuriosityResult>;
}

const cache = new Map<number, CuriosityResult>();

let activeRequests = 0;
const MAX_CONCURRENT = 2;

export class AIService {
  constructor(private provider: AIProvider) {}

  async getCuriosity(item: ShelfItem): Promise<CuriosityResult> {
    const cached = cache.get(item.id);
    if (cached) return cached;

    const MAX_WAIT_MS = 10_000;
    const POLL_INTERVAL_MS = 200;
    let waited = 0;

    while (activeRequests >= MAX_CONCURRENT) {
      if (waited >= MAX_WAIT_MS) {
        throw new Error('AI service timeout: too many concurrent requests');
      }
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
      waited += POLL_INTERVAL_MS;
    }

    activeRequests++;
    try {
      const result = await this.provider.generateCuriosity(item);
      cache.set(item.id, result);
      return result;
    } finally {
      activeRequests--;
    }
  }

  clearCache(): void {
    cache.clear();
  }
}
