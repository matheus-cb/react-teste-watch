import React from 'react';
import { TouchableOpacity } from 'react-native';

interface PressableProps {
  onPress?: () => void;
  children: React.ReactNode;
}

export function Pressable({ onPress, children }: PressableProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      delayPressIn={0}
      delayPressOut={100}
      onPress={onPress}
    >
      {children}
    </TouchableOpacity>
  );
}
