/**
 * GeminiAdapter — TEMPORARIAMENTE DESATIVADO
 * Motivo: cota diária esgotada (erro 429 RESOURCE_EXHAUSTED)
 * Para reativar:
 *   1. Verificar cota em https://ai.dev/rate-limit
 *   2. Descomentar imports e chamadas em HomeScreen.tsx
 *   3. Remover este comentário
 * Modelo: gemini-2.0-flash-lite | SDK: @google/genai
 */
import { GoogleGenAI } from '@google/genai';
import { ShelfItem, ItemDomain } from '../../sdui/types';
import { AIProvider, CuriosityResult } from './AIService';
import { ENV } from '../../config/env';

const DOMAIN_CONTEXT: Record<ItemDomain, string> = {
  Content: 'uma partida ou evento esportivo',
  Collection: 'uma coleção de conteúdo esportivo, highlights ou perfil de atleta',
  Team: 'um time ou equipe esportiva',
  News: 'uma notícia esportiva',
};

function buildPrompt(item: ShelfItem): string {
  const context = DOMAIN_CONTEXT[item.domain] ?? 'um conteúdo esportivo';
  return [
    'Você é um assistente de uma plataforma de streaming esportivo.',
    `Gere uma curiosidade interessante e concisa (máximo 2 frases) sobre ${context}.`,
    `Título: "${item.title}"`,
    item.subtitle ? `Contexto: "${item.subtitle}"` : '',
    'Responda apenas com a curiosidade, sem introdução, sem aspas, em português.',
  ]
    .filter(Boolean)
    .join('\n');
}

export class GeminiAdapter implements AIProvider {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: ENV.geminiApiKey });
  }

  async generateCuriosity(item: ShelfItem): Promise<CuriosityResult> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.0-flash-lite',
        contents: buildPrompt(item),
      });
      const text = response.text?.trim() ?? 'Não foi possível gerar uma curiosidade.';
      return { text, source: 'gemini' };
    } catch (error) {
      console.log('[Gemini] erro completo:', JSON.stringify(error, null, 2));
      console.log('[Gemini] mensagem:', error instanceof Error ? error.message : String(error));
      console.log('[Gemini] key length:', ENV.geminiApiKey.length);
      throw error;
    }
  }
}
