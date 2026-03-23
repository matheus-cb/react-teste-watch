import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from '../../design-system/components/atoms/Text';
import { Badge } from '../../design-system/components/atoms/Badge';
import { Skeleton } from '../../design-system/components/atoms/Skeleton';
import { MoreButton } from '../../design-system/components/atoms/MoreButton';
import { Icon } from '../../design-system/components/atoms/Icon';

describe('Atom: Text', () => {
  it('renderiza sem crash com cada variant', () => {
    const variants = [
      'heading-xl', 'heading-lg', 'heading-md',
      'body-md', 'body-bold', 'caption', 'label',
    ] as const;
    variants.forEach(variant => {
      const { getByText } = render(
        <Text variant={variant}>Conteudo de teste</Text>
      );
      expect(getByText('Conteudo de teste')).toBeTruthy();
    });
  });

  it('renderiza children corretamente', () => {
    const { getByText } = render(<Text variant="body-md">Ola mundo</Text>);
    expect(getByText('Ola mundo')).toBeTruthy();
  });

  it('renderiza texto vazio sem crash', () => {
    expect(() => render(<Text variant="body-md">{''}</Text>)).not.toThrow();
  });
});

describe('Atom: Badge', () => {
  it('renderiza label corretamente', () => {
    const { getByText } = render(<Badge label="LIVE NOW" variant="live" />);
    expect(getByText('LIVE NOW')).toBeTruthy();
  });

  it('renderiza variant default sem crash', () => {
    expect(() =>
      render(<Badge label="DEFAULT" variant="default" />)
    ).not.toThrow();
  });

  it('renderiza variant live sem crash', () => {
    expect(() =>
      render(<Badge label="AO VIVO" variant="live" />)
    ).not.toThrow();
  });
});

describe('Atom: Skeleton', () => {
  it('renderiza com dimensoes fornecidas', () => {
    const { UNSAFE_root } = render(
      <Skeleton width={200} height={100} borderRadius={8} />
    );
    expect(UNSAFE_root).toBeTruthy();
  });

  it('renderiza sem borderRadius (usa default 0)', () => {
    expect(() =>
      render(<Skeleton width={100} height={50} />)
    ).not.toThrow();
  });
});

describe('Atom: Icon', () => {
  const variants = [
    'hamburger', 'close', 'soccer', 'basketball',
    'f1', 'play', 'chevron-right', 'headphones',
    'trophy', 'more', 'football-sport', 'basketball-sport', 'f1-sport',
  ] as const;

  variants.forEach(variant => {
    it(`renderiza variant "${variant}" sem crash`, () => {
      expect(() =>
        render(<Icon variant={variant} size={24} />)
      ).not.toThrow();
    });
  });

  it('usa cor padrao quando color nao fornecida', () => {
    expect(() => render(<Icon variant="play" />)).not.toThrow();
  });
});

describe('Atom: MoreButton', () => {
  it('renderiza sem crash', () => {
    expect(() => render(<MoreButton />)).not.toThrow();
  });

  it('aceita onPress opcional', () => {
    const onPress = jest.fn();
    expect(() => render(<MoreButton onPress={onPress} />)).not.toThrow();
  });

  it('aceita size e color customizados', () => {
    expect(() =>
      render(<MoreButton size={20} color="#FFFFFF" />)
    ).not.toThrow();
  });
});
