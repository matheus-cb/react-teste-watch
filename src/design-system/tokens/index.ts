export const colors = {
  brand: { primary: '#0049C8', accent: '#C5023C' },
  neutral: { bg: '#000000', surface: '#0C0C0C' },
  text: { primary: '#FAFAFA', secondary: '#8B949E' },
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const typography = {
  heading: {
    xl: { fontFamily: 'Oswald-Light', fontSize: 32, lineHeight: 40, letterSpacing: 0 },
    lg: { fontFamily: 'Oswald-Bold', fontWeight: '700' as const, fontSize: 24, lineHeight: 28, letterSpacing: 0 },
    md: { fontFamily: 'Oswald-Medium', fontSize: 18, lineHeight: 24, letterSpacing: 0 },
  },
  body: {
    md: { fontFamily: 'Oswald-Regular', fontSize: 14, lineHeight: 20, letterSpacing: 0 },
    bold: { fontFamily: 'Oswald-Bold', fontSize: 16, lineHeight: 22, letterSpacing: 0 },
  },
  caption: { fontFamily: 'Oswald-Regular', fontSize: 14, lineHeight: 16, letterSpacing: 0.5 },
  label: { fontFamily: 'Oswald-Medium', fontSize: 14, lineHeight: 14, letterSpacing: 1, textTransform: 'uppercase' as const },
};

export const radius = { sm: 2, md: 4, lg: 8 };

export const layout = {
  screenPadding: 24,
};

export const button = {
  paddingVertical: 6,
  paddingHorizontal: spacing.xl,
  height: 46,
};
