import { Loader } from "@/components/Loader";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { GenericId } from "convex/values";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const profile = useQuery(api.users.getUserProfile, { id: id as Id<"users"> });
  const posts = useQuery(api.posts.getPostsByUser, {
    userId: id as Id<"users">,
  });
  const isFollowing = useQuery(api.users.isFollowing, {
    followingId: id as Id<"users">,
  });

  const toggleFollow = useMutation(api.users.toggleFollow);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)");
  };

  if (!profile || !posts || isFollowing === undefined) return <Loader />;

  function setSelectedPost(item: {
    imageUrl: string;
    _id: GenericId<"posts">;
    _creationTime: number;
    caption?: string | undefined;
    comments: number;
    userId: GenericId<"users">;
    storageId: GenericId<"_storage">;
    likes: number;
  }): void {
    throw new Error("Function not implemented.");
  }

  const { width } = Dimensions.get("window");

  return (
    <View className="flex-1 bg-background">
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface/50">
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>

        <Text className="text-white font-semibold text-lg">
          {profile.username}
        </Text>

        <View className="w-6" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-4">
          <View className="flex-row items-center mb-4">
            <Image
              source={profile.image}
              style={{ width: 80, height: 80, borderRadius: 40 }}
              contentFit="cover"
              cachePolicy="memory-disk"
            />

            <View className="flex-1 flex-row justify-around ml-6">
              <View className="items-center">
                <Text className="text-white font-bold text-[17px] mb-1">
                  {profile.posts}
                </Text>
                <Text className="text-gray-400 text-[13px]">Posts</Text>
              </View>
              <View className="items-center">
                <Text className="text-white font-bold text-[17px] mb-1">
                  {profile.followers}
                </Text>
                <Text className="text-gray-400 text-[13px]">Followers</Text>
              </View>
              <View className="items-center">
                <Text className="text-white font-bold text-[17px] mb-1">
                  {profile.following}
                </Text>
                <Text className="text-gray-400 text-[13px]">Following</Text>
              </View>
            </View>
          </View>

          <Text className="text-white font-semibold text-[15px] mb-1">
            {profile.fullname}
          </Text>
          {profile.bio && (
            <Text className="text-white text-[14px] mb-2">{profile.bio}</Text>
          )}

          <Pressable
            className={`px-6 py-2 rounded-lg mt-4 ${
              isFollowing ? "bg-surface border border-primary" : "bg-primary"
            }`}
            onPress={() => toggleFollow({ followingId: id as Id<"users"> })}
          >
            <Text
              className={`text-center text-[14px] font-semibold text-white ${
                isFollowing ? "text-white" : "text-white"
              }`}
            >
              {isFollowing ? "Following" : "Follow"}
            </Text>
          </Pressable>
        </View>

        <View className="flex-row flex-wrap justify-between px-1">
          {posts.length === 0 ? (
            <View className="flex-1 items-center mt-10 justify-center py-12 gap-3">
              <Ionicons name="images-outline" size={48} color={COLORS.grey} />
              <Text className="text-gray-400 text-base">No posts yet</Text>
            </View>
          ) : (
            <FlatList
              data={posts}
              numColumns={3}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="flex-1/3 aspect-square p-[1px]"
                  onPress={() => setSelectedPost(item)}
                >
                  <Image
                    source={item.imageUrl}
                    contentFit="cover"
                    transition={200}
                    style={{
                      flex: 1,
                      width: width * 0.33,
                      height: width * 0.33,
                    }}
                  />
                </TouchableOpacity>
              )}
              keyExtractor={item => item._id}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
