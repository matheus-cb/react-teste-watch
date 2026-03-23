export const colors = {
  brand: { primary: '#1A3C5C', accent: '#E63946' },
  neutral: { bg: '#000000', surface: '#0D1117' },
  text: { primary: '#FFFFFF', secondary: '#8B949E' },
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const typography = {
  heading: {
    lg: { fontWeight: '700' as const, fontSize: 20 },
    xl: { fontWeight: '700' as const, fontSize: 22 },
  },
  body: {
    md: {
      fontWeight: '400' as const,
      fontSize: 14,
      lineHeight: 22,
    },
  },
  caption: { fontWeight: '400' as const, fontSize: 12 },
};

export const radius = { sm: 4, md: 8, lg: 16 };
