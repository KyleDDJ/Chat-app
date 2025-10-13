/*
 * DOCU: Posts component responsible for rendering a single post with author info and image.
 * Last Updated At: October 10 2025
 * @author Master
 */

import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Link } from "expo-router";
import React, { useCallback, useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import CommentsModal from "./CommentsModal";

/* Types */
interface PostsProps {
  post: {
    _id: Id<"posts">;
    imageUrl: string;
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

interface PostsState {
  has_image_error: boolean;
}

/*
 * DOCU: Posts - Renders author info, image, and options for each post.
 * @param post: The post object containing author details and image URL
 * Last Updated At: October 10 2025
 * @author Kyle
 */
const Posts: React.FC<PostsProps> = ({ post }) => {
  const { width } = Dimensions.get("window");

  // ADD THIS DEBUG LOG
  console.log("Posts component received:", {
    postId: post._id,
    imageUrl: post.imageUrl,
    imageUrlType: typeof post.imageUrl,
    imageUrlStartsWith: post.imageUrl?.substring(0, 50),
  });

  const [is_liked, setIsLiked] = useState(post.isLiked);
  const [is_bookmarked, setIsBookmarked] = useState(post.isLiked);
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

  /*
   * DOCU: Handles toggling like status and updating like count accordingly.
   */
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

  /*
   * DOCU: Handles deleting a post if the current user is the author.
   */
  const handleDelete = async () => {
    try {
      await deletePost({ postId: post._id });
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  /* State Management */
  const [post_state, setPostState] = useState<PostsState>({
    has_image_error: false,
  });

  /*
   * DOCU: Handle image load error and trigger fallback display.
   * Last Updated At: October 10 2025
   * @author Kyle
   */
  const handleImageError = useCallback(
    (error: any) => {
      console.log("=== IMAGE ERROR DETAILS ===");
      console.log("Error object:", JSON.stringify(error, null, 2));
      console.log("Post ID:", post._id);
      console.log("Image URL:", post.imageUrl);
      console.log("==========================");
      setPostState({ has_image_error: true });
    },
    [post._id, post.imageUrl]
  );

  /* Render Methods */
  const renderAuthorSection = () => (
    <View className={authorContainerStyles}>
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
        <TouchableOpacity className={authorTouchableStyles}>
          <Image
            source={{ uri: post?.author?.image }}
            style={{ width: 32, height: 32, borderRadius: 16 }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={200}
          />
          <Text className={authorNameStyles}>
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

  /*
   * DOCU: Renders the post image along with like, comment, and bookmark options.
   * Last Updated At: October 10 2025
   * @author Kyle
   */
  const renderPostWithInfo = () => (
    <View className="flex-col px-1">
      <Image
        source={
          post_state.has_image_error
            ? require("@/assets/background/def-img.jpg")
            : { uri: post.imageUrl }
        }
        placeholder={{ blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj" }}
        style={{ width: width, height: width }}
        contentFit="cover"
        transition={200}
        cachePolicy="none" // Changed from "memory-disk"
        onError={handleImageError}
        recyclingKey={post._id} // Add unique key
      />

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
              name={"chatbubble-outline"}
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
    <View className={containerStyles}>
      {renderAuthorSection()}
      {renderPostWithInfo()}
    </View>
  );
};

/* NativeWind Tailwind Styles */
const containerStyles = "mb-4";
const authorContainerStyles = "flex-row items-center justify-between p-3";
const authorTouchableStyles = "flex-row items-center";
const authorNameStyles = "text-sm font-semibold text-white ml-2";

export default Posts;
export type { PostsProps };
