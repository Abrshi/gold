import { Stack, Tabs } from 'expo-router';
import React from 'react';
import "./global.css";
const _layout = () => {
  return (
    <Stack >
      <Tabs.Screen
           name="(tabs)" 
           options={
            
              { 
                title: 'Home',
                 headerShown: false 
                 }
                 }
        /> 
      <Tabs.Screen name="calculator" options={{ title: 'Calculator', headerShown: false }} />
      <Tabs.Screen name="news" options={{ title: 'News', headerShown: false }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', headerShown: false }} />
    </Stack>
  )
}

export default _layout