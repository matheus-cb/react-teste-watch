import { AIService } from './AIService';
import { GeminiAdapter } from './GeminiAdapter';

export const aiService = new AIService(new GeminiAdapter());
export type { CuriosityResult } from './AIService';
