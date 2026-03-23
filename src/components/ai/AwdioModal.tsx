import React from 'react';
import {
  Modal, View, TouchableOpacity,
  TouchableWithoutFeedback, Linking, StyleSheet,
} from 'react-native';
import { Text, Icon } from '../../design-system/components/atoms';
import { colors, spacing, radius, typography, layout } from '../../design-system/tokens';

const AWDIO_URL = 'https://awdio.com.br/';

interface AwdioModalProps {
  visible: boolean;
  onClose: () => void;
}

export function AwdioModal({ visible, onClose }: AwdioModalProps) {
  const handleConfirm = async () => {
    onClose();
    try {
      const supported = await Linking.canOpenURL(AWDIO_URL);
      if (supported) {
        await Linking.openURL(AWDIO_URL);
      }
    } catch {
      // falha silenciosa — URL inválida ou sem browser
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.card}>
              <View style={styles.titleRow}>
                <Icon variant="headphones" size={20} color={colors.text.primary} />
                <Text variant="heading-md" style={styles.title}>Ouvir no Awdio</Text>
              </View>
              <Text variant="body-md" style={styles.message}>
                Você será redirecionado para o site da Awdio. Deseja continuar?
              </Text>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                  <Text variant="body-bold" style={styles.cancelText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                  <Text variant="body-bold" style={styles.confirmText}>Continuar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
  },
  card: {
    backgroundColor: '#222222',
    borderRadius: radius.lg,
    padding: spacing.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.text.primary,
  },
  message: {
    color: colors.text.secondary,
    lineHeight: typography.body.md.lineHeight,
    marginBottom: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.brand.primary,
    alignItems: 'center',
  },
  cancelText: {
    color: colors.brand.primary,
  },
  confirmButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.brand.primary,
    alignItems: 'center',
  },
  confirmText: {
    color: colors.text.primary,
  },
});
