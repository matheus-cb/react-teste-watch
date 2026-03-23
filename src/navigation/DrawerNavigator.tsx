import React, { useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer, DarkTheme, NavigationContainerRef } from '@react-navigation/native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, SportDrawer } from '../components/organisms';
import { TabNavigator, TabParamList, TabName } from './TabNavigator';
import { colors } from '../design-system/tokens';
import { ENV } from '../config/env';

const WatchBrasilTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.neutral.bg,
    card: colors.neutral.surface,
    border: colors.neutral.surface,
    primary: colors.brand.primary,
    text: colors.text.primary,
    notification: colors.brand.accent,
  },
};

const TAB_TITLES: Record<TabName, string> = {
  Football: 'Futebol',
  NBA: 'NBA',
  F1: 'F\u00F3rmula 1',
  MockAll: 'Mock',
};

const SPORT_ICONS: Record<TabName, 'football-sport' | 'basketball-sport' | 'f1-sport' | 'trophy'> = {
  Football: 'football-sport',
  NBA: 'basketball-sport',
  F1: 'f1-sport',
  MockAll: 'trophy',
};

function DrawerContent() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabName>('Football');
  const [drawerVisible, setDrawerVisible] = useState(false);
  const navigationRef = useRef<NavigationContainerRef<TabParamList>>(null);

  const handleSelectTab = (tab: TabName) => {
    setActiveTab(tab);
    navigationRef.current?.navigate(tab as never);
    setTimeout(() => setDrawerVisible(false), 250);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <AppBar
        title={TAB_TITLES[activeTab]}
        onMenuPress={() => setDrawerVisible(true)}
        sportIcon={SPORT_ICONS[activeTab]}
      />
      <View style={styles.content}>
        <NavigationContainer theme={WatchBrasilTheme} ref={navigationRef}>
          <TabNavigator />
        </NavigationContainer>
      </View>
      <SportDrawer
        visible={drawerVisible}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onClose={() => setDrawerVisible(false)}
      />
    </View>
  );
}

export function DrawerNavigator() {
  return (
    <SafeAreaProvider>
      <DrawerContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  content: {
    flex: 1,
  },
});
