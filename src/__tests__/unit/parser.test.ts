import { parseShelves } from '../../sdui/parser';

describe('parseShelves', () => {

  describe('cenarios validos', () => {
    it('retorna array vazio para input vazio', () => {
      expect(parseShelves([])).toEqual([]);
    });

    it('retorna array vazio para input nao-array', () => {
      expect(parseShelves(null)).toEqual([]);
      expect(parseShelves(undefined)).toEqual([]);
      expect(parseShelves('string')).toEqual([]);
      expect(parseShelves(42)).toEqual([]);
      expect(parseShelves({})).toEqual([]);
    });

    it('parseia shelf valida corretamente', () => {
      const raw = [{
        id: 1,
        position: 0,
        title: 'Test Shelf',
        subtitle: 'Test subtitle',
        layout: 'Carousel',
        items: [{
          id: 10,
          title: 'Item Title',
          subtitle: 'Item subtitle',
          image_url: 'https://example.com/img.jpg',
          domain: 'Content',
        }],
      }];
      const result = parseShelves(raw);
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Test Shelf');
      expect(result[0].items).toHaveLength(1);
      expect(result[0].items[0].domain).toBe('Content');
    });

    it('ordena shelves por position ascendente', () => {
      const raw = [
        { id: 1, position: 2, title: 'C', subtitle: '', layout: 'List', items: [] },
        { id: 2, position: 0, title: 'A', subtitle: '', layout: 'Banner', items: [] },
        { id: 3, position: 1, title: 'B', subtitle: '', layout: 'Carousel', items: [] },
      ];
      const result = parseShelves(raw);
      expect(result[0].title).toBe('A');
      expect(result[1].title).toBe('B');
      expect(result[2].title).toBe('C');
    });
  });

  describe('resiliencia — campos ausentes', () => {
    it('shelf com position ausente recebe position Infinity', () => {
      const raw = [
        { id: 1, position: 0, title: 'First', subtitle: '', layout: 'List', items: [] },
        { id: 2, title: 'No Position', subtitle: '', layout: 'Carousel', items: [] },
      ];
      const result = parseShelves(raw);
      expect(result[0].title).toBe('First');
      expect(result[1].title).toBe('No Position');
    });

    it('item com image_url null recebe string vazia', () => {
      const raw = [{
        id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Carousel',
        items: [{ id: 1, title: 'Item', subtitle: '', image_url: null, domain: 'Content' }],
      }];
      const result = parseShelves(raw);
      expect(result[0].items[0].image_url).toBe('');
    });

    it('item com image_url ausente recebe string vazia', () => {
      const raw = [{
        id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Carousel',
        items: [{ id: 1, title: 'Item', subtitle: '', domain: 'Content' }],
      }];
      const result = parseShelves(raw);
      expect(result[0].items[0].image_url).toBe('');
    });

    it('shelf com items ausentes recebe array vazio', () => {
      const raw = [{ id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'List' }];
      const result = parseShelves(raw);
      expect(result[0].items).toEqual([]);
    });
  });

  describe('resiliencia — domains e layouts', () => {
    it('domain desconhecido e tratado sem quebrar', () => {
      const raw = [{
        id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Carousel',
        items: [{ id: 1, title: 'Item', subtitle: '', image_url: '', domain: 'Podcast' }],
      }];
      const result = parseShelves(raw);
      expect(result[0].items).toHaveLength(1);
    });

    it('layout desconhecido filtra a shelf', () => {
      const raw = [{
        id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Grid',
        items: [{ id: 1, title: 'Item', subtitle: '', image_url: '', domain: 'Content' }],
      }];
      const result = parseShelves(raw);
      expect(result).toHaveLength(0);
    });

    it('todos os domains validos sao aceitos', () => {
      const domains = ['News', 'Content', 'Collection', 'Team'];
      domains.forEach(domain => {
        const raw = [{
          id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Carousel',
          items: [{ id: 1, title: 'Item', subtitle: '', image_url: '', domain }],
        }];
        const result = parseShelves(raw);
        expect(result[0].items[0].domain).toBe(domain);
      });
    });

    it('todos os layouts validos sao aceitos', () => {
      const layouts = ['Banner', 'Carousel', 'List'];
      layouts.forEach(layout => {
        const raw = [{ id: 1, position: 0, title: 'Shelf', subtitle: '', layout, items: [] }];
        const result = parseShelves(raw);
        expect(result).toHaveLength(1);
      });
    });
  });

  describe('resiliencia — itens com id ausente', () => {
    it('item com id ausente recebe id unico (nao zero)', () => {
      const raw = [{
        id: 1, position: 0, title: 'Shelf', subtitle: '', layout: 'Carousel',
        items: [
          { title: 'Item 1', subtitle: '', image_url: '', domain: 'Content' },
          { title: 'Item 2', subtitle: '', image_url: '', domain: 'News' },
        ],
      }];
      const result = parseShelves(raw);
      const ids = result[0].items.map(i => i.id);
      expect(ids[0]).not.toBe(0);
      expect(ids[1]).not.toBe(0);
      expect(ids[0]).not.toBe(ids[1]);
    });
  });

  describe('nunca lanca excecao', () => {
    it('nao lanca para inputs invalidos', () => {
      expect(() => parseShelves(null)).not.toThrow();
      expect(() => parseShelves(undefined)).not.toThrow();
      expect(() => parseShelves([{ invalid: true }])).not.toThrow();
      expect(() => parseShelves([null, undefined, 42])).not.toThrow();
    });
  });
});
