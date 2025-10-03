import { tokenCache } from "@/cache";
import { COLORS } from "@/constants/Colors";
import InitialLayout from "@/screens/InitailLayout";
import { ClerkLoaded, ClerkProvider } from "@clerk/clerk-expo";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "./globals.css";

const publishedKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!publishedKey) {
  throw new Error(
    "Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env"
  );
}

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishedKey}>
      <ClerkLoaded>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
            <InitialLayout />
          </SafeAreaView>
        </SafeAreaProvider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
