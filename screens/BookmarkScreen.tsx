/**
 * DOCU: BookmarkScreen component displays all posts that the user has bookmarked.
 * It fetches bookmarks from the Convex backend and renders them in a responsive
 * grid layout. If no bookmarks are found, an empty state is displayed.
 *
 * Last Updated At: October 14, 2025
 * @author Kyle
 */

import { Loader } from "@/components/Loader";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";

const BookmarkScreen: React.FC = () => {
  /**
   * DOCU: Fetches all bookmarked posts from the Convex backend.
   * Automatically updates in real-time through convex/react.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  const bookmarkedPosts = useQuery(api.bookmarks.getBookmarkedPosts);

  /**
   * DOCU: Displays a loading state while bookmarks are being fetched.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  if (bookmarkedPosts === undefined) return <Loader />;

  /**
   * DOCU: Displays a fallback UI when no bookmarks are found.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  if (bookmarkedPosts.length === 0) return <NoBookmarksFound />;

  /**
   * DOCU: Main UI layout containing the bookmarks header and grid list.
   * Uses ScrollView with wrapping grid layout for visual consistency.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface">
        <Text className="text-[24px] font-jet text-primary">Bookmarks</Text>
      </View>

      {/* Bookmarks Grid */}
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

/**
 * DOCU: NoBookmarksFound component renders an empty state UI when
 * the user has not bookmarked any posts.
 *
 * Last Updated At: October 14, 2025
 * @author Kyle
 */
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
