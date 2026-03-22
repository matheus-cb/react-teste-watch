import React, { useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, SportDrawer } from '../components/organisms';
import { TabNavigator, TabParamList, TabName } from './TabNavigator';
import { colors } from '../design-system/tokens';

const TAB_TITLES: Record<TabName, string> = {
  Football: 'Futebol',
  NBA: 'NBA',
  F1: 'F\u00F3rmula 1',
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
      />
      <View style={styles.content}>
        <NavigationContainer ref={navigationRef}>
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
