import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { colors } from '../design-system/tokens';
import { ENV } from '../config/env';

export type TabName = 'Football' | 'NBA' | 'F1' | 'MockAll';

export type TabParamList = {
  Football: { page: 1 };
  NBA: { page: 2 };
  F1: { page: 3 };
  MockAll: { page: 4 };
};

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
        sceneStyle: { backgroundColor: colors.neutral.bg },
      }}
    >
      <Tab.Screen
        name="Football"
        component={HomeScreen}
        initialParams={{ page: 1 }}
      />
      <Tab.Screen
        name="NBA"
        component={HomeScreen}
        initialParams={{ page: 2 }}
      />
      <Tab.Screen
        name="F1"
        component={HomeScreen}
        initialParams={{ page: 3 }}
      />
      {ENV.useMock && (
        <Tab.Screen
          name="MockAll"
          component={HomeScreen}
          initialParams={{ page: 4 }}
        />
      )}
    </Tab.Navigator>
  );
}
