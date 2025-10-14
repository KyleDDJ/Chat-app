import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { View } from "react-native";

interface Props {
  size: number;
  color: string;
}

export function ProfileTabIcon({ size, color }: Props) {
  const { userId } = useAuth();
  const currentUser = useQuery(api.users.getUserByClerkId, {
    clerkId: userId ? userId : "skip",
  });

  if (!currentUser?.image) {
    return <Ionicons name="person-circle-outline" size={size} color={color} />;
  }

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: color,
      }}
    >
      <Image
        source={currentUser?.image}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
      />
    </View>
  );
}
