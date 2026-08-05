/**
 * @file app/(tabs)/_layout.tsx
 * @description NEXTTRP bottom tab navigator.
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { CompareTray } from '../../components/home/CompareTray';
import { Colors } from '../../constants/colors';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface TabIconProps {
  focused: boolean;
  outlineName: IoniconName;
  filledName: IoniconName;
}

function TabIcon({ focused, outlineName, filledName }: TabIconProps): React.ReactElement {
  return (
    <View style={[styles.iconWrap, focused && styles.iconWrapFocused]}>
      <Ionicons
        name={focused ? filledName : outlineName}
        size={22}
        color={focused ? Colors.tabActive : Colors.tabInactive}
      />
    </View>
  );
}

export default function TabsLayout(): React.ReactElement {
  return (
    <View style={styles.root}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.tabActive,
          tabBarInactiveTintColor: Colors.tabInactive,
          tabBarLabelStyle: styles.label,
          tabBarStyle: styles.tabBar,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} outlineName="home-outline" filledName="home" />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} outlineName="search-outline" filledName="search" />
            ),
          }}
        />
        <Tabs.Screen
          name="bookings"
          options={{
            title: 'Bookings',
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} outlineName="calendar-outline" filledName="calendar" />
            ),
          }}
        />
        <Tabs.Screen
          name="wishlist"
          options={{
            title: 'Wishlist',
            href: '/(tabs)/wishlist',
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} outlineName="heart-outline" filledName="heart" />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} outlineName="person-outline" filledName="person" />
            ),
          }}
        />
      </Tabs>

      <CompareTray />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E2E8F0',
    borderTopWidth: 1,
    height: 72,
    paddingBottom: 16,
    paddingTop: 6,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  iconWrapFocused: {
    backgroundColor: '#F0FDFA',
  },
});
