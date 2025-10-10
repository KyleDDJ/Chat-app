import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* Import components */
import { Loader } from "@/components/Loader";
import Posts from "@/components/Posts";
import Story from "@/components/Story";

/* Import constants */
import { COLORS } from "@/constants/Colors";
import { STORIES } from "@/constants/MockData";
import { api } from "@/convex/_generated/api";

/* Types */
interface HomeScreenProps {}

/**
 * HomeScreen - Main feed screen of the app
 * Displays user stories and feed posts
 * Uses Convex for fetching posts
 *
 * Last Updated: October 10, 2025
 * @author Kyle
 */
const HomeScreen: React.FC<HomeScreenProps> = () => {
  const { signOut } = useAuth();
  const posts = useQuery(api.posts.getFeedPosts);

  /* DOCU: Setup or initialization logic */
  useEffect(() => {}, []);

  /* DOCU: Handles sign-out from Clerk */
  const handleSignOut = () => {
    signOut();
  };

  /* Render methods */
  const renderHeader = () => (
    <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface w-full">
      <Text className="text-[24px] font-jetbrains text-primary">spotlight</Text>
      <TouchableOpacity onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={24} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );

  const renderStories = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="py-3 border-b border-surface"
    >
      {STORIES.map(story => (
        <Story key={story.id} story={story} />
      ))}
    </ScrollView>
  );

  const renderPosts = () => (
    <>
      {posts?.map(post => (
        <Posts key={post._id} post={post} />
      ))}
    </>
  );

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center bg-background">
      <Text className="text-lg text-primary">No Post Yet</Text>
    </View>
  );

  /* Conditional states */
  if (posts === undefined) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Loader />
      </SafeAreaView>
    );
  }

  if (posts.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        {renderHeader()}
        {renderEmptyState()}
      </SafeAreaView>
    );
  }

  /* Main render */
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <SafeAreaView className="flex-1 bg-background">
        {renderHeader()}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {renderStories()}
          {renderPosts()}
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default HomeScreen;
