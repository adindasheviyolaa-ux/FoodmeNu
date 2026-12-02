import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#F47B20',
        tabBarInactiveTintColor: '#999999',
        tabBarStyle: {
          height: 65,
          paddingTop: 7,
          paddingBottom: 7,
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>⌂</Text>,
        }}
      />

      <Tabs.Screen
        name="katalog"
        options={{
          title: 'Katalog',
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>▦</Text>,
        }}
      />

      <Tabs.Screen
        name="keranjang"
        options={{
          title: 'Keranjang',
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>🛒</Text>,
        }}
      />

      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: () => <Text style={{ fontSize: 19 }}>♙</Text>,
        }}
      />
    </Tabs>
  );
}