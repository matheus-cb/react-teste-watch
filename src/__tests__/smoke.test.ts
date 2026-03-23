describe('Test setup', () => {
  it('setup is working', () => {
    expect(true).toBe(true);
  });

  it('tokens are defined', () => {
    const { colors, spacing, radius, typography } =
      require('../design-system/tokens');
    expect(colors.brand.primary).toBeDefined();
    expect(colors.neutral.bg).toBeDefined();
    expect(spacing.md).toBe(16);
    expect(radius.md).toBe(4);
    expect(typography.heading.xl.fontSize).toBe(32);
  });
});
