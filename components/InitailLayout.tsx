// import { useAuth } from "@clerk/clerk-expo";
// import { Stack, useRouter, useSegments } from "expo-router";
// import { useEffect } from "react";

// export default function InitialLayout() {
//   const { isLoaded, isSignedIn } = useAuth();

//   const segments = useSegments();
//   const router = useRouter();

//   useEffect(() => {
//     if (!isLoaded) return;

//     const inAuthScreen = segments[0] === "(auth)";

//     if (!isSignedIn && !inAuthScreen) router.replace("/(auth)/login");
//     else if (isSignedIn && inAuthScreen) router.replace("/(tabs)/create");
//   }, [isLoaded, isSignedIn, segments]);

//   if (!isLoaded) return null;

//   return <Stack screenOptions={{ headerShown: false }} />;
// }

import { api } from "@/convex/_generated/api";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useMutation, useQuery } from "convex/react";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

export default function InitialLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const segments = useSegments();
  const router = useRouter();

  const createUser = useMutation(api.users.createUser);
  const existingUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );

  useEffect(() => {
    if (!isLoaded || !user) return;

    if (isSignedIn && existingUser === null) {
      console.log("Creating new user in database...");
      createUser({
        clerkId: user.id,
        username:
          user.username ||
          user.emailAddresses[0]?.emailAddress.split("@")[0] ||
          "user",
        fullname: user.fullName || user.firstName || "User",
        email: user.emailAddresses[0]?.emailAddress || "",
        image: user.imageUrl || "",
        bio: "",
      }).catch(error => {
        console.error("Failed to create user:", error);
      });
    }
  }, [isLoaded, user, isSignedIn, existingUser, createUser]);

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthScreen = segments[0] === "(auth)";

    if (!isSignedIn && !inAuthScreen) {
      router.replace("/(auth)/login");
    } else if (isSignedIn && inAuthScreen) {
      if (existingUser !== undefined) {
        router.replace("/(tabs)/create");
      }
    }
  }, [isLoaded, isSignedIn, segments, existingUser, router]);

  if (!isLoaded || (isSignedIn && existingUser === undefined)) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
