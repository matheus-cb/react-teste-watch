import { resolveComponent } from '../../sdui/registry';
import { ShelfLayout, ItemDomain } from '../../sdui/types';

const ALL_LAYOUTS: ShelfLayout[] = ['Banner', 'Carousel', 'List'];
const ALL_DOMAINS: ItemDomain[] = ['Content', 'Collection', 'Team', 'News'];

describe('resolveComponent', () => {

  describe('12 combinacoes obrigatorias', () => {
    ALL_LAYOUTS.forEach(layout => {
      ALL_DOMAINS.forEach(domain => {
        it(`${layout}_${domain} retorna componente com variant correta`, () => {
          const result = resolveComponent(layout, domain);
          expect(result).not.toBeNull();
          expect(result).toBeDefined();
          expect(result!.Component).toBeDefined();
          expect(typeof result!.Component).toBe('function');
          const expectedVariant = layout.toLowerCase();
          expect(result!.variant).toBe(expectedVariant);
        });
      });
    });
  });

  describe('fallback para domain desconhecido', () => {
    ALL_LAYOUTS.forEach(layout => {
      it(`${layout} com domain desconhecido retorna GenericCard`, () => {
        const result = resolveComponent(layout, 'UnknownDomain' as ItemDomain);
        expect(result).not.toBeNull();
        expect(result!.Component).toBeDefined();
        expect(result!.variant).toBe(layout.toLowerCase());
      });
    });
  });

  describe('layout desconhecido retorna null', () => {
    it('layout desconhecido retorna null', () => {
      const result = resolveComponent('Grid' as ShelfLayout, 'Content');
      expect(result).toBeNull();
    });

    it('layout vazio retorna null', () => {
      const result = resolveComponent('' as ShelfLayout, 'Content');
      expect(result).toBeNull();
    });
  });

  describe('componentes sao funcoes React validas', () => {
    it('todos os 12 componentes resolvidos sao funcoes', () => {
      ALL_LAYOUTS.forEach(layout => {
        ALL_DOMAINS.forEach(domain => {
          const result = resolveComponent(layout, domain);
          expect(typeof result!.Component).toBe('function');
        });
      });
    });

    it('componentes diferentes para domains diferentes no mesmo layout', () => {
      const contentResult = resolveComponent('Carousel', 'Content');
      const teamResult = resolveComponent('Carousel', 'Team');
      expect(contentResult!.Component).not.toBe(teamResult!.Component);
    });
  });

  describe('variant corresponde ao layout', () => {
    it('Banner -> variant banner', () => {
      expect(resolveComponent('Banner', 'Content')!.variant).toBe('banner');
    });
    it('Carousel -> variant carousel', () => {
      expect(resolveComponent('Carousel', 'Content')!.variant).toBe('carousel');
    });
    it('List -> variant list', () => {
      expect(resolveComponent('List', 'Content')!.variant).toBe('list');
    });
  });
});
