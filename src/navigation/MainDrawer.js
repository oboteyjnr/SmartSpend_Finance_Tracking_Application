import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import MainTabs from './MainTabs';
import SettingsScreen from '../screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: 'center',
        drawerIcon: ({ color, size }) => (
          <MaterialCommunityIcons
            name={route.name === 'SmartSpend' ? 'wallet-outline' : 'cog-outline'}
            color={color}
            size={size}
          />
        ),
      })}
    >
      <Drawer.Screen name="SmartSpend" component={MainTabs} options={{ headerShown: false }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}
