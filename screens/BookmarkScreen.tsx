import { Loader } from "@/components/Loader";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";

const BookmarkScreen: React.FC = () => {
  const bookmarkedPosts = useQuery(api.bookmarks.getBookmarkedPosts);

  if (bookmarkedPosts === undefined) return <Loader />;
  if (bookmarkedPosts.length === 0) return <NoBookmarksFound />;

  return (
    <View className="flex-1 bg-background">
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface">
        <Text className="text-[24px] font-jet text-primary">Bookmarks</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 10,
          flexDirection: "row",
          flexWrap: "wrap",
        }}
        showsVerticalScrollIndicator={false}
      >
        {bookmarkedPosts.map(post => {
          if (!post || !post.imageUrl) return null;

          return (
            <View key={post._id} style={{ width: "33.33%", padding: 1 }}>
              <Image
                source={{ uri: post.imageUrl }}
                style={{ width: "100%", aspectRatio: 1 }}
                contentFit="cover"
                transition={200}
                cachePolicy="memory-disk"
                placeholder={{ blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj" }}
              />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

function NoBookmarksFound() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Ionicons name="bookmark-outline" size={48} color={COLORS.grey} />
      <Text className="text-lg font-jet text-primary mt-2">
        No bookmarks found.
      </Text>
    </View>
  );
}

export default BookmarkScreen;
