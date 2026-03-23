import React, { useEffect, useState, useRef } from 'react';
import { Modal, View, TouchableWithoutFeedback, Animated, StyleSheet } from 'react-native';
import { ShelfItem } from '../../sdui/types';
import { aiService, CuriosityResult } from '../../services/ai';
import { Text, Skeleton } from '../../design-system/components/atoms';
import { colors, spacing, radius, typography, layout } from '../../design-system/tokens';

interface CuriositySheetProps {
  item: ShelfItem | null;
  onClose: () => void;
}

export function CuriositySheet({ item, onClose }: CuriositySheetProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CuriosityResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const translateY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (!item) return;

    setResult(null);
    setError(null);
    setLoading(true);

    translateY.setValue(300);
    Animated.spring(translateY, {
      toValue: 0,
      tension: 70,
      friction: 12,
      useNativeDriver: true,
    }).start();

    const requestedId = item.id;

    aiService
      .getCuriosity(item)
      .then((res) => {
        if (requestedId !== item.id) return;
        setResult(res);
        setLoading(false);
      })
      .catch(() => {
        if (requestedId !== item.id) return;
        setError('Não foi possível gerar a curiosidade.');
        setLoading(false);
      });
  }, [item]);

  const handleClose = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 250,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  if (!item) return null;

  return (
    <Modal visible={!!item} animationType="none" transparent>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
              <View style={styles.handle} />
              <Text variant="body-md" style={styles.title}>{item.title}</Text>
              <Text variant="caption" style={styles.subtitle}>{item.subtitle}</Text>
              <View style={styles.divider} />

              {loading && (
                <View>
                  <Skeleton width={300} height={16} borderRadius={radius.sm} />
                  <Skeleton width={240} height={16} borderRadius={radius.sm} />
                </View>
              )}

              {error && (
                <Text variant="body-md" style={styles.error}>{error}</Text>
              )}

              {result && (
                <View>
                  <Text variant="body-md" style={styles.curiosity}>{result.text}</Text>
                  <Text variant="caption" style={styles.source}>
                    {'\u2726'} Gerado por IA {'\u00B7'} {result.source}
                  </Text>
                </View>
              )}
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.neutral.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: layout.screenPadding,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.text.secondary,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral.bg,
    marginBottom: spacing.md,
  },
  curiosity: {
    lineHeight: typography.body.md.lineHeight,
  },
  source: {
    color: colors.text.secondary,
    marginTop: spacing.md,
  },
  error: {
    color: colors.brand.accent,
  },
});
