import { colors, spacing, radius, typography, layout, button } from
  '../../design-system/tokens';

describe('Design Tokens', () => {

  describe('colors', () => {
    it('todas as cores estao definidas e sao strings hex validas', () => {
      const hexPattern = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
      expect(colors.brand.primary).toMatch(hexPattern);
      expect(colors.brand.accent).toMatch(hexPattern);
      expect(colors.neutral.bg).toMatch(hexPattern);
      expect(colors.neutral.surface).toMatch(hexPattern);
      expect(colors.text.primary).toMatch(hexPattern);
      expect(colors.text.secondary).toMatch(hexPattern);
    });

    it('valores corretos conforme Figma', () => {
      expect(colors.brand.primary).toBe('#0049C8');
      expect(colors.brand.accent).toBe('#C5023C');
      expect(colors.neutral.bg).toBe('#000000');
      expect(colors.neutral.surface).toBe('#0C0C0C');
      expect(colors.text.primary).toBe('#FAFAFA');
    });
  });

  describe('spacing', () => {
    it('todos os valores de espacamento sao numeros positivos', () => {
      Object.values(spacing).forEach(value => {
        expect(typeof value).toBe('number');
        expect(value).toBeGreaterThan(0);
      });
    });

    it('escala de espacamento e progressiva', () => {
      expect(spacing.xs).toBeLessThan(spacing.sm);
      expect(spacing.sm).toBeLessThan(spacing.md);
      expect(spacing.md).toBeLessThan(spacing.lg);
      expect(spacing.lg).toBeLessThan(spacing.xl);
    });

    it('valores exatos conforme definicao', () => {
      expect(spacing.xs).toBe(4);
      expect(spacing.sm).toBe(8);
      expect(spacing.md).toBe(16);
      expect(spacing.lg).toBe(24);
      expect(spacing.xl).toBe(32);
    });
  });

  describe('radius', () => {
    it('todos os valores de radius sao numeros positivos', () => {
      Object.values(radius).forEach(value => {
        expect(typeof value).toBe('number');
        expect(value).toBeGreaterThanOrEqual(0);
      });
    });

    it('escala de radius e progressiva', () => {
      expect(radius.sm).toBeLessThan(radius.md);
      expect(radius.md).toBeLessThan(radius.lg);
    });
  });

  describe('typography', () => {
    it('todos os estilos de tipografia tem fontFamily', () => {
      expect(typography.heading.xl.fontFamily).toBeDefined();
      expect(typography.heading.lg.fontFamily).toBeDefined();
      expect(typography.heading.md.fontFamily).toBeDefined();
      expect(typography.body.md.fontFamily).toBeDefined();
      expect(typography.body.bold.fontFamily).toBeDefined();
      expect(typography.caption.fontFamily).toBeDefined();
      expect(typography.label.fontFamily).toBeDefined();
    });

    it('lineHeight e sempre maior ou igual ao fontSize', () => {
      expect(typography.heading.xl.lineHeight).toBeGreaterThanOrEqual(
        typography.heading.xl.fontSize
      );
      expect(typography.heading.lg.lineHeight).toBeGreaterThanOrEqual(
        typography.heading.lg.fontSize
      );
      expect(typography.heading.md.lineHeight).toBeGreaterThanOrEqual(
        typography.heading.md.fontSize
      );
      expect(typography.body.md.lineHeight).toBeGreaterThanOrEqual(
        typography.body.md.fontSize
      );
    });

    it('fontSizes sao positivos e dentro de range razoavel', () => {
      const allStyles = [
        typography.heading.xl,
        typography.heading.lg,
        typography.heading.md,
        typography.body.md,
        typography.body.bold,
        typography.caption,
        typography.label,
      ];
      allStyles.forEach(style => {
        expect(style.fontSize).toBeGreaterThan(0);
        expect(style.fontSize).toBeLessThanOrEqual(64);
      });
    });
  });

  describe('layout', () => {
    it('screenPadding e igual a spacing.lg', () => {
      expect(layout.screenPadding).toBe(spacing.lg);
    });
  });

  describe('button', () => {
    it('tokens de botao estao definidos', () => {
      expect(button.paddingVertical).toBeDefined();
      expect(button.paddingHorizontal).toBeDefined();
      expect(button.height).toBeDefined();
    });

    it('altura do botao e maior que paddingVertical * 2', () => {
      expect(button.height).toBeGreaterThan(button.paddingVertical * 2);
    });
  });
});
