import { Loader } from "@/components/Loader";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";
import { api } from "../convex/_generated/api";

const BookmarkScreen: React.FC = () => {
  const bookmarkedPosts = useQuery(api.bookmarks.getBookmarkedPosts);

  if (bookmarkedPosts === undefined) return <Loader />;
  if (bookmarkedPosts.length === 0) return <NoBookmarksFound />;

  return (
    <View className="flex-1 bg-background">
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface">
        <Text className="text-[24px] font-jet text-primary">Bookmark</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 10,
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {bookmarkedPosts.map(post => {
          if (!post) return null;
          return (
            <View key={post._id} style={{ width: "33.33%", padding: 1 }}>
              <Image
                source={{ uri: post.imageUrl }}
                style={{ width: "100%", aspectRatio: 1 }}
                contentFit="cover"
                transition={200}
                cachePolicy="memory-disk"
                placeholder={{ blurhash: "LEHC4WWB2yk8pyoJadR*.7kCMdnj" }}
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
      <Text className="text-lg font-jet text-primary">No bookmarks found.</Text>
    </View>
  );
}

export default BookmarkScreen;
