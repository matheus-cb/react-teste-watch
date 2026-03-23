export const ENV = {
  geminiApiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '',
  // Para ATIVAR mock: alterar para true e acessar aba "Mock" no drawer
  // Para DESATIVAR: manter false (padrão de produção)
  useMock: false,
};
