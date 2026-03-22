import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { colors } from '../../tokens';

interface SkeletonProps {
  width: number;
  height: number;
  borderRadius?: number;
}

export function Skeleton({ width, height, borderRadius = 0 }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1.0,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: colors.neutral.surface,
        opacity,
      }}
    />
  );
}
