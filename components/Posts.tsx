import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Link } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import CommentsModal from "./CommentsModal";

interface PostsProps {
  post: {
    _id: Id<"posts">;
    imageUrl: string;
    storageId?: Id<"_storage">;
    caption?: string;
    likes: number;
    comments: number;
    _creationTime: number;
    isLiked: boolean;
    isBookmarked: boolean;
    author: {
      _id: string;
      username: string;
      image: string;
    };
  };
}

const Posts: React.FC<PostsProps> = ({ post }) => {
  const { width } = Dimensions.get("window");
  const [imageUrl, setImageUrl] = useState(post.imageUrl);
  const [imageError, setImageError] = useState(false);
  const [imageKey, setImageKey] = useState(0); // Force re-render

  // Debug logging
  useEffect(() => {
    console.log("=== POSTS COMPONENT ===");
    console.log("Post ID:", post._id);
    console.log("Storage ID:", post.storageId);
    console.log("Image URL:", post.imageUrl);
    console.log("URL length:", post.imageUrl?.length);
    console.log("URL valid:", post.imageUrl?.startsWith("http"));
    console.log("======================");
  }, [post._id, post.imageUrl]);

  // Update imageUrl when post.imageUrl changes
  useEffect(() => {
    if (post.imageUrl && post.imageUrl !== imageUrl) {
      setImageUrl(post.imageUrl);
      setImageError(false);
      setImageKey(prev => prev + 1); // Force image reload
    }
  }, [post.imageUrl]);

  const [is_liked, setIsLiked] = useState(post.isLiked);
  const [is_bookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [likes_count, setLikesCount] = useState(post.likes);
  const [comments_count, setCommentsCount] = useState(post.comments);
  const [show_comments, setShowComments] = useState(false);

  const { user } = useUser();

  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user ? { clerkId: user.id } : "skip"
  );

  const toggleLike = useMutation(api.posts.toggleLike);
  const toggleBookmark = useMutation(api.bookmarks.toggleBookmark);
  const deletePost = useMutation(api.posts.deletePost);

  const handleLikeToggle = async () => {
    try {
      const newIsLiked = await toggleLike({ postId: post._id });
      setIsLiked(newIsLiked);
      setLikesCount(prev => prev + (newIsLiked ? 1 : -1));
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const handleBookmark = async () => {
    const newIsBookmarked = await toggleBookmark({ postId: post._id });
    setIsBookmarked(newIsBookmarked);
  };

  const handleDelete = async () => {
    try {
      await deletePost({ postId: post._id });
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const handleImageError = useCallback((error: any) => {
    console.log("=== IMAGE LOAD ERROR ===");
    console.log("Error:", JSON.stringify(error, null, 2));
    console.log("Post ID:", post._id);
    console.log("Attempted URL:", imageUrl);
    console.log("=======================");
    setImageError(true);
  }, [post._id, imageUrl]);

  const renderAuthorSection = () => (
    <View className="flex-row items-center justify-between p-3">
      <Link
        href={
          currentUser?._id === post.author._id
            ? "/(tabs)/profile"
            : {
                pathname: "/user/[id]",
                params: { id: post.author._id },
              }
        }
        asChild
      >
        <TouchableOpacity className="flex-row items-center">
          <Image
            source={{ uri: post?.author?.image }}
            style={{ width: 32, height: 32, borderRadius: 16 }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={200}
          />
          <Text className="text-sm font-semibold text-white ml-2">
            {post?.author?.username || "Unknown User"}
          </Text>
        </TouchableOpacity>
      </Link>

      {post.author._id === currentUser?._id ? (
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={20} color={COLORS.red} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.white} />
        </TouchableOpacity>
      )}
    </View>
  );

  const renderPostWithInfo = () => (
    <View className="flex-col px-1">
      {imageUrl && !imageError ? (
        <Image
          key={`post-image-${post._id}-${imageKey}`}
          source={{ uri: imageUrl }}
          placeholder={{ blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj" }}
          style={{ width: width, height: width }}
          contentFit="cover"
          transition={200}
          cachePolicy="none"
          onError={handleImageError}
        />
      ) : (
        <View 
          style={{ width: width, height: width }} 
          className="bg-surface justify-center items-center"
        >
          <Ionicons name="image-outline" size={48} color={COLORS.grey} />
          <Text className="text-grey mt-2">Image unavailable</Text>
        </View>
      )}

      <View className="flex-row justify-between items-center px-2 py-4">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity onPress={handleLikeToggle}>
            <Ionicons
              name={is_liked ? "heart" : "heart-outline"}
              size={24}
              color={is_liked ? COLORS.red : COLORS.white}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowComments(true)}>
            <Ionicons
              name="chatbubble-outline"
              size={24}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={handleBookmark}>
          <Ionicons
            name={is_bookmarked ? "bookmark" : "bookmark-outline"}
            size={24}
            color={is_bookmarked ? COLORS.secondary : COLORS.white}
          />
        </TouchableOpacity>
      </View>

      <View className="px-2">
        <Text className="text-white font-600 text-lg mb-2">
          {likes_count > 0 ? `${likes_count} likes` : "No likes yet"}
        </Text>
        {post.caption && (
          <View className="flex-row mb-2">
            <Text className="text-lg font-600 text-white mb-2 mr-2">
              {post.author.username}
            </Text>
            <Text className="text-lg text-white flex-1">{post.caption}</Text>
          </View>
        )}

        {comments_count > 0 && (
          <TouchableOpacity onPress={() => setShowComments(true)}>
            <Text className="text-grey">
              View all {comments_count} comments
            </Text>
          </TouchableOpacity>
        )}

        <Text className="text-grey text-xs mt-1">
          {formatDistanceToNow(post._creationTime, { addSuffix: true })}
        </Text>
      </View>

      <CommentsModal
        postId={post._id}
        visible={show_comments}
        onClose={() => setShowComments(false)}
        onCommentAdded={() => setCommentsCount(prev => prev + 1)}
      />
    </View>
  );

  return (
    <View className="mb-4">
      {renderAuthorSection()}
      {renderPostWithInfo()}
    </View>
  );
};

export default Posts;
export type { PostsProps };
