import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { colors } from '../../tokens';

interface SkeletonProps {
  width: number;
  height: number;
  borderRadius?: number;
}

export function Skeleton({ width, height, borderRadius = 0 }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1.0,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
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
