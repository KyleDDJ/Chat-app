import { Stack } from "expo-router";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "./globals.css";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* <Stack.Screen
            name="notification"
            options={{ title: "Feed", headerShown: false }}
          />
          <Stack.Screen
            name="profile"
            options={{ title: "Profile", headerShown: false }}
          /> */}
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
