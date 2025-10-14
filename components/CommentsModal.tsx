import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Comment from "./Comment";
import { Loader } from "./Loader";

type CommentsModalProps = {
  postId: Id<"posts">;
  visible: boolean;
  onClose: () => void;
  onCommentAdded: () => void;
};

export default function CommentsModal({
  postId,
  visible,
  onClose,
  onCommentAdded,
}: CommentsModalProps) {
  const [new_comment, setNewComment] = useState("");
  const comments = useQuery(api.comments.getComments, { postId });
  const addComment = useMutation(api.comments.addComment);
  const { user } = useUser();

  const handleAddComment = async () => {
    if (!new_comment.trim()) return;

    try {
      await addComment({ content: new_comment.trim(), postId });
      setNewComment("");
      Keyboard.dismiss();
      onCommentAdded();
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      onRequestClose={onClose}
      animationType="slide"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          backgroundColor: COLORS.surface,
          marginBottom: Platform.OS === "ios" ? 44 : 0,
          flex: 1,
          marginTop: Platform.OS === "ios" ? 44 : 0,
        }}
      >
        <View className="flex-row items-center px-4 h-14 border-b border-gray-400 justify-between">
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={COLORS.white} />
          </TouchableOpacity>
          <Text className="absolute left-0 right-0 text-center text-white text-base font-semibold">
            Comments
          </Text>
          <View className="w-6" />
        </View>
        {comments === undefined ? (
          <Loader />
        ) : (
          <FlatList
            data={comments}
            keyExtractor={item => item._id}
            renderItem={({ item }) => <Comment comment={item} />}
            contentContainerStyle={{ paddingBottom: 16, flexGrow: 1 }}
            showsVerticalScrollIndicator={true}
            ListEmptyComponent={
              <View className="flex-1 items-center justify-center">
                <Text className="text-gray-400">No comments yet</Text>
              </View>
            }
          />
        )}

        <View className="flex-row items-center px-4 py-4 border-t border-t-[1px] border-t-gray-400 bg-surface">
          <Image
            source={{ uri: user?.imageUrl }}
            style={{ width: 25, height: 25, borderRadius: 18, marginRight: 10 }}
            contentFit="cover"
          />
          <TextInput
            placeholder="Write a comment..."
            placeholderTextColor={COLORS.gray500}
            value={new_comment}
            onChangeText={setNewComment}
            multiline
            style={{
              flex: 1,
              color: COLORS.white,
              paddingVertical: 8,
              paddingHorizontal: 16,
              marginRight: 12,
              backgroundColor: COLORS.surfaceLight,
              borderRadius: 10,
              fontSize: 14,
            }}
          />
          <TouchableOpacity
            onPress={handleAddComment}
            disabled={!new_comment.trim()}
          >
            <Text
              style={{
                borderRadius: 20,
                paddingVertical: 8,
                paddingHorizontal: 20,
                fontSize: 14,
                color: new_comment.trim() ? COLORS.white : COLORS.grey,
                fontWeight: "600",
                opacity: new_comment.trim() ? 1 : 0.5,
                backgroundColor: new_comment.trim()
                  ? COLORS.light_green
                  : COLORS.surfaceLight,
              }}
            >
              Post
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
