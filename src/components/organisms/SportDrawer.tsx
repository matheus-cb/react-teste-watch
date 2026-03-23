import React, { useState, useEffect, useRef } from 'react';
import { View, Modal, TouchableOpacity, TouchableWithoutFeedback, Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Icon } from '../../design-system/components/atoms';
import { AwdioModal } from '../ai/AwdioModal';
import { colors, spacing } from '../../design-system/tokens';
import { ENV } from '../../config/env';

const DURATION_NORMAL = 350;
const DRAWER_WIDTH = 280;

type TabName = 'Football' | 'NBA' | 'F1' | 'MockAll';

interface SportDrawerProps {
  visible: boolean;
  activeTab: TabName;
  onSelectTab: (tab: TabName) => void;
  onClose: () => void;
}

type IconVariantName = 'soccer' | 'basketball' | 'f1' | 'trophy';

const BASE_TABS: { name: TabName; icon: IconVariantName; label: string }[] = [
  { name: 'Football', icon: 'soccer', label: 'Futebol' },
  { name: 'NBA', icon: 'basketball', label: 'NBA' },
  { name: 'F1', icon: 'f1', label: 'F\u00F3rmula 1' },
];

const TABS = ENV.useMock
  ? [...BASE_TABS, { name: 'MockAll' as TabName, icon: 'trophy' as IconVariantName, label: 'Todos os Componentes' }]
  : BASE_TABS;

export function SportDrawer({ visible, activeTab, onSelectTab, onClose }: SportDrawerProps) {
  const [awdioVisible, setAwdioVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const drawerTranslateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: DURATION_NORMAL,
          useNativeDriver: true,
        }),
        Animated.spring(drawerTranslateX, {
          toValue: 0,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(drawerTranslateX, {
          toValue: -DRAWER_WIDTH,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, overlayOpacity, drawerTranslateX]);

  const handleSelect = (tab: TabName) => {
    onSelectTab(tab);
  };

  return (
    <>
    <Modal visible={visible} animationType="none" transparent>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          <TouchableWithoutFeedback>
            <Animated.View
              style={[
                styles.drawer,
                { paddingTop: insets.top, transform: [{ translateX: drawerTranslateX }] },
              ]}
            >
              <View style={styles.header}>
                <Text variant="heading-lg" style={styles.headerTitle}>Watch Brasil</Text>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                  <Icon variant="close" size={20} />
                </TouchableOpacity>
              </View>
              <View style={styles.divider} />
              {TABS.map((tab) => {
                const isActive = tab.name === activeTab;
                return (
                  <TouchableOpacity
                    key={tab.name}
                    style={[
                      styles.tabItem,
                      isActive && styles.tabItemActive,
                    ]}
                    onPress={() => handleSelect(tab.name)}
                  >
                    <Icon variant={tab.icon} size={18} color={isActive ? colors.text.primary : colors.text.secondary} />
                    <Text
                      variant="body-md"
                      style={isActive ? styles.tabTextActive : styles.tabTextInactive}
                    >
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <View style={styles.awdioDivider} />
              <TouchableOpacity
                style={styles.awdioButton}
                onPress={() => setAwdioVisible(true)}
              >
                <Icon variant="headphones" size={18} color={colors.text.secondary} />
                <Text variant="body-md" style={styles.awdioText}>Ouvir no Awdio</Text>
              </TouchableOpacity>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
    <AwdioModal
      visible={awdioVisible}
      onClose={() => setAwdioVisible(false)}
    />
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    flexDirection: 'row',
  },
  drawer: {
    width: DRAWER_WIDTH,
    height: '100%',
    backgroundColor: colors.neutral.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    flex: 1,
    color: colors.text.primary,
  },
  closeButton: {
    padding: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral.bg,
    marginVertical: spacing.md,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  tabItemActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderLeftColor: 'rgba(255,255,255,0.4)',
  },
  tabTextActive: {
    color: colors.text.primary,
  },
  tabTextInactive: {
    color: colors.text.secondary,
  },
  awdioDivider: {
    height: 1,
    backgroundColor: colors.neutral.bg,
    marginVertical: spacing.md,
    marginHorizontal: spacing.lg,
  },
  awdioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  awdioText: {
    color: colors.text.secondary,
  },
});
