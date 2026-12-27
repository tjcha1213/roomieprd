import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';
import { colors } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const icon = (glyph: string, color: unknown) => <Text style={{ fontSize: 19, color: String(color ?? colors.muted) }}>{glyph}</Text>;

export default function TabLayout() {
  const { role } = useApp();
  const host = role === 'host';
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.green,
      tabBarInactiveTintColor: '#7D8E87',
      tabBarStyle: { height: 78, paddingTop: 8, paddingBottom: 10, backgroundColor: '#FFFEFA', borderTopColor: colors.line },
      tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
      sceneStyle: { backgroundColor: colors.cream },
    }}>
      <Tabs.Screen name="index" options={{ title: host ? 'Dashboard' : 'Discover', tabBarIcon: ({ color }) => icon(host ? '▦' : '⌂', color) }} />
      <Tabs.Screen name="saved" options={{ title: host ? 'Listings' : 'Saved', tabBarIcon: ({ color }) => icon(host ? '▤' : '♡', color) }} />
      <Tabs.Screen name="inbox" options={{ title: host ? 'Inquiries' : 'Inbox', tabBarBadge: 2, tabBarIcon: ({ color }) => icon('◌', color) }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => icon('○', color) }} />
    </Tabs>
  );
}
