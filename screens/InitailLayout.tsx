import { useAuth } from "@clerk/clerk-expo";
import { Stack } from "expo-router";
import React from "react";

const InitialLayout: React.FC = () => {
  const { isSignedIn } = useAuth();

  return (
    <Stack>
      {isSignedIn ? (
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      ) : (
        <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
      )}
    </Stack>
  );
};

export default InitialLayout;
