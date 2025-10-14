import { Loader } from "@/components/Loader";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { useAuth } from "@clerk/clerk-expo";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const ProfileScreen: React.FC = () => {
  const { signOut, userId } = useAuth();
  const [is_edit_modal_visible, setIsEditModalVisible] = useState(false);
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    userId ? { clerkId: userId } : "skip"
  );

  const [edited_profile, setEditedProfile] = useState({
    fullname: currentUser?.fullname || "",
    bio: currentUser?.bio || "",
  });

  const [selected_post, setSelectedPost] = useState<Doc<"posts"> | null>(null);
  const posts = useQuery(api.posts.getPostsByUser, {});

  const updateProfile = useMutation(api.users.updateProfile);

  const handleSaveProfile = async () => {
    await updateProfile(edited_profile);
    setIsEditModalVisible(false);
  };

  if (!currentUser || posts === undefined) {
    return <Loader />;
  }

  const { width } = Dimensions.get("window");

  function NoPostsFound() {
    return (
      <View className="flex-1 bg-background mt-10 justify-center items-center">
        <Ionicons name="images-outline" size={48} color={COLORS.grey} />
        <Text className="text-[20px] text-white mt-2">No posts yet</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-surface w-full">
        <View className="flex-row items-center gap-2 justify-center">
          <Ionicons name="lock-closed-outline" size={20} color={COLORS.white} />
          <Text className="text-2xl font-jet text-white">
            {edited_profile.fullname}
          </Text>
          <Ionicons
            name="chevron-down-outline"
            size={16}
            color={COLORS.white}
          />
          <FontAwesome name="circle" size={10} color={COLORS.red} />
        </View>
        <View>
          <TouchableOpacity onPress={() => signOut()}>
            <Ionicons name="log-out-outline" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-4">
          <View className="flex-row items-center justify-between mb-4">
            <Image
              source={currentUser.image}
              style={{
                width: width * 0.2,
                height: width * 0.2,
                borderRadius: width * 0.1,
              }}
              contentFit="cover"
            />
            <View className="flex-row justify-around flex-1 ml-6">
              <View className="items-center">
                <Text className="text-[17px] font-bold text-white">
                  {currentUser.posts}
                </Text>
                <Text className="text-[13px] text-gray-400">Posts</Text>
              </View>

              <View className="items-center">
                <Text className="text-[17px] font-bold text-white">
                  {currentUser.followers}
                </Text>
                <Text className="text-[13px] text-gray-400">Followers</Text>
              </View>

              <View className="items-center">
                <Text className="text-[17px] font-bold text-white">
                  {currentUser.following}
                </Text>
                <Text className="text-[13px] text-gray-400">Following</Text>
              </View>
            </View>
          </View>
          <Text className="text-[13px] font-bold text-white mb-2">
            {currentUser.fullname}
          </Text>
          {currentUser.bio && (
            <Text className="text-[13px] text-white">{currentUser.bio}</Text>
          )}
        </View>

        <View className="p-4 flex-row gap-4">
          <View className="flex-row items-center gap-2">
            <Ionicons name="at-circle-outline" size={20} color={COLORS.white} />
            <Text className="text-[13px] font-bold text-white">
              {currentUser.username}
            </Text>
          </View>

          <View className="flex-row items-center gap-2">
            <Ionicons name="logo-facebook" size={20} color={COLORS.white} />
            <Text className="text-[13px] font-bold text-white">
              Kyle De Jesus
            </Text>
          </View>
        </View>

        <View className="flex-row p-2 gap-2 mt-2">
          <TouchableOpacity
            className="flex-1 bg-surface p-2 rounded-lg items-center justify-center"
            onPress={() => setIsEditModalVisible(true)}
          >
            <Text className="text-white font-semibold text-center">
              Edit Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-1 bg-surface p-2 rounded-lg items-center justify-center">
            <Text className="text-white font-semibold text-center">
              Share Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-surface p-2 rounded-lg items-center justify-center">
            <Ionicons name="share-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {posts.length === 0 && <NoPostsFound />}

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
        />

        <Modal
          visible={is_edit_modal_visible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsEditModalVisible(false)}
          style={{ borderTopWidth: 2, borderTopColor: COLORS.primary }}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              className="flex-1 justify-end bg-[rgba(0,0,0,0.6)]"
            >
              <View className="bg-background rounded-t-2xl p-5 h-1/2">
                <View className="flex-row items-center justify-between mb-4 border-b  border-surface pb-2">
                  <Text className="text-xl font-jet text-white">
                    Edit Profile
                  </Text>
                  <TouchableOpacity
                    onPress={() => setIsEditModalVisible(false)}
                  >
                    <Ionicons name="close" size={24} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
                <View className="mb-4">
                  <Text className="text-sm text-gray-300 mb-1">Name</Text>
                  <TextInput
                    className="border bg-surface border-surface rounded-lg px-3 py-4 text-white"
                    value={edited_profile.fullname}
                    onChangeText={text =>
                      setEditedProfile(prev => ({ ...prev, fullname: text }))
                    }
                    placeholder="Enter name"
                    placeholderTextColor={COLORS.grey}
                  />
                </View>

                <View className="mb-6">
                  <Text className="text-sm text-gray-300 mb-1">Bio</Text>
                  <TextInput
                    className="border bg-surface border-surface rounded-lg px-3 py-2 text-white h-24"
                    value={edited_profile.bio}
                    onChangeText={text =>
                      setEditedProfile(prev => ({ ...prev, bio: text }))
                    }
                    multiline
                    numberOfLines={4}
                    placeholderTextColor={COLORS.grey}
                    textAlignVertical="top"
                  />
                </View>
                <TouchableOpacity
                  className="bg-primary rounded-xl py-3"
                  onPress={handleSaveProfile}
                >
                  <Text className="text-white text-center font-jet text-base">
                    Save Changes
                  </Text>
                </TouchableOpacity>
              </View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </Modal>

        <Modal
          visible={!!selected_post}
          animationType="fade"
          transparent={true}
          onRequestClose={() => setSelectedPost(null)}
        >
          <View className="flex-1 bg-[rgba(0,0,0,0.9)] justify-center">
            {selected_post && (
              <View className="bg-background max-h-[90%]">
                <View className="flex-row items-center justify-end p-3 border-b border-surface/30 bg-background/95">
                  <TouchableOpacity onPress={() => setSelectedPost(null)}>
                    <Ionicons name="close" size={24} color={COLORS.white} />
                  </TouchableOpacity>
                </View>

                <Image
                  source={selected_post.imageUrl}
                  cachePolicy="memory-disk"
                  style={{ width: width * 1, height: width * 1 }}
                />
              </View>
            )}
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
