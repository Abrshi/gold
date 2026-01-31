import { AntDesign } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Animated, Text, View } from 'react-native';

const TabIcon = ({ focused, name, label }) => {
  return (
    <View className="items-center justify-center">
      <Animated.View
        className={`w-16 h-8 rounded-3xl items-center justify-center  ${
          focused ? 'bg-orange-600/35 shadow-lg' : 'bg-none'
        }`}
        style={{
          transform: [{ scale: focused ? 1.1 : 1 }],
        }}
      >
        <AntDesign
          name={name}
          size={21}
          color={focused ? '#1a1a1a' : '#555'}
        />
      </Animated.View>
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        className={`mt-1 text-sm font-medium w-20 text-center ${
          focused ? 'text-gray-900' : 'text-gray-500'
        }`}
      >
        {label}
      </Text>
    </View>
  );
};

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen

        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarShowLabel: false,
           tabBarStyle: {
        
                height: 120,
                paddingTop: 20,
                width: '100%',
              },
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="home" label="Home" />
          ),
        }}
      />

      <Tabs.Screen
        name="calculator"
        options={{
          title: 'Calculator',
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
        
                height: 120,
                paddingTop: 20,
                width: '100%',
              },
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="calculator" label="Calculator" />
          ),
        }}
      />

      <Tabs.Screen
        name="news"
        options={{
          title: 'News',
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
        
                height: 120,
                paddingTop: 20,
                width: '100%',
              },
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="book" label="News" />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
        
                height: 120,
                paddingTop: 20,
                width: '100%',
              },
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="setting" label="Settings" />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
