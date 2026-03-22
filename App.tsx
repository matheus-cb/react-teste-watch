import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DrawerNavigator } from './src/navigation/DrawerNavigator';
import { colors } from './src/design-system/tokens';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ExpoStatusBar style="light" backgroundColor={colors.neutral.bg} translucent={false} />
      <View style={styles.container}>
        <DrawerNavigator />
      </View>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.neutral.bg },
});
