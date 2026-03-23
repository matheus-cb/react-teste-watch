export const ENV = {
  geminiApiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '',
  // Para ATIVAR mock: alterar para true OU usar perfil "mock" do EAS Build
  // Para DESATIVAR: manter false (padrão de produção)
  useMock: process.env.EXPO_PUBLIC_USE_MOCK === 'true' || false,
};
