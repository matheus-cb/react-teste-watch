import React from 'react';
import { Image as ExpoImage, ImageStyle } from 'expo-image';
import { View, DimensionValue, ViewStyle } from 'react-native';
import { colors } from '../../tokens';

interface ImageAtomProps {
  source: string | null | undefined;
  width: DimensionValue;
  height: DimensionValue;
  borderRadius?: number;
  style?: ImageStyle;
}

export function Image({ source, width, height, borderRadius = 0, style }: ImageAtomProps) {
  if (!source) {
    return (
      <View
        style={[
          { width, height, borderRadius, backgroundColor: colors.neutral.surface },
          style,
        ]}
      />
    );
  }

  return (
    <ExpoImage
      source={{
        uri: source,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
        },
      }}
      style={[
        { width, height, borderRadius, backgroundColor: colors.neutral.surface },
        style,
      ]}
      contentFit="cover"
      onLoad={() => console.log('[Image] carregou:', source)}
      onError={() => console.log('[Image] falhou:', source)}
    />
  );
}
