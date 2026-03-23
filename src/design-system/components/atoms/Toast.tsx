import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../tokens';

export type ToastType = 'error' | 'warning' | 'success' | 'info';

interface ToastProps {
  message: string;
  type?: ToastType;
  visible: boolean;
  duration?: number;
  onHide: () => void;
}

const TOAST_CONFIG: Record<ToastType, {
  backgroundColor: string;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  iconColor: string;
  borderColor: string;
}> = {
  error: {
    backgroundColor: colors.neutral.surface,
    iconName: 'alert-circle',
    iconColor: colors.brand.accent,
    borderColor: colors.brand.accent,
  },
  warning: {
    backgroundColor: colors.neutral.surface,
    iconName: 'warning',
    iconColor: '#F59E0B',
    borderColor: '#F59E0B',
  },
  success: {
    backgroundColor: colors.neutral.surface,
    iconName: 'checkmark-circle',
    iconColor: '#22C55E',
    borderColor: '#22C55E',
  },
  info: {
    backgroundColor: colors.neutral.surface,
    iconName: 'information-circle',
    iconColor: colors.brand.primary,
    borderColor: colors.brand.primary,
  },
};

export function Toast({
  message,
  type = 'info',
  visible,
  duration = 3500,
  onHide,
}: ToastProps) {
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const config = TOAST_CONFIG[type];

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          tension: 70,
          friction: 12,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();

      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: -100,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => onHide());
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration, translateY, opacity, onHide]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: config.backgroundColor,
          borderLeftColor: config.borderColor,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <Ionicons
        name={config.iconName}
        size={20}
        color={config.iconColor}
        style={styles.icon}
      />
      <View style={styles.messageContainer}>
        <Animated.Text style={styles.message}>
          {message}
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    borderLeftWidth: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    zIndex: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    marginRight: spacing.sm,
  },
  messageContainer: {
    flex: 1,
  },
  message: {
    fontFamily: typography.body.md.fontFamily,
    fontSize: typography.body.md.fontSize,
    lineHeight: typography.body.md.lineHeight,
    color: colors.text.primary,
  },
});
