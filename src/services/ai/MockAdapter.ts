import { ShelfItem } from '../../sdui/types';
import { AIProvider, CuriosityResult } from './AIService';

export class MockAdapter implements AIProvider {
  async generateCuriosity(item: ShelfItem): Promise<CuriosityResult> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      text: `Curiosidade simulada sobre "${item.title}". Use este adapter em testes.`,
      source: 'mock',
    };
  }
}
