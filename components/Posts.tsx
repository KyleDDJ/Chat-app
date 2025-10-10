import { COLORS } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";

export default function Posts({ post }: { post: any }) {
  const { width } = Dimensions.get("window");
  const [image_error, setImageError] = useState(false);

  return (
    <View style={{ marginBottom: 16 }}>
      <View className="flex-row itemx-center justify-between p-3">
        <Link href={"/(tabs)/notification"} asChild>
          <TouchableOpacity className="flex-row items-center">
            <Image
              source={{ uri: post.author.image }}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                marginRight: 8,
              }}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={200}
            />
            <Text className="text-sm font-semibold text-white">
              {post?.author?.username || "Unknown User"}
            </Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.white} />
        </TouchableOpacity>

        {/* <TouchableOpacity>
          <Ionicons name="trash-outline" size={20} color={COLORS.primary} />
        </TouchableOpacity> */}
      </View>
      <Image
        source={
          image_error
            ? require("@/assets/background/auth-bg-3.png")
            : { uri: post.imageUrl }
        }
        style={{
          width: width,
          height: width,
        }}
        contentFit="cover"
        transition={200}
        cachePolicy="memory-disk"
        onError={() => {
          console.warn("Post image failed to load, showing fallback");
          setImageError(true);
        }}
      />
    </View>
  );
}
