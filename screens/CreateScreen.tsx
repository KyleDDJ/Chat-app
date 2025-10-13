import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const CreateScreen: React.FC = () => {
  const router = useRouter();
  const { user } = useUser();

  const [caption, setCaption] = useState("");
  const [selected_image, setSelectedImage] = useState<string | null>(null);
  const [is_sharing, setIsSharing] = useState(false);

  const { width } = Dimensions.get("window");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const generateUploadUrl = useMutation(api.posts.generateUploadUrl);
  const createPost = useMutation(api.posts.createPost);

  const handleShare = async () => {
    if (!selected_image) return;

    try {
      setIsSharing(true);

      const uploadUrl = await generateUploadUrl();

      const imageResponse = await fetch(selected_image);
      const imageBlob = await imageResponse.blob();

      const uploadResponse = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          "Content-Type": imageBlob.type || "image/jpeg",
        },
        body: imageBlob,
      });

      if (!uploadResponse.ok) {
        throw new Error(`Upload failed: ${uploadResponse.statusText}`);
      }

      const { storageId } = await uploadResponse.json();

      console.log("Upload successful, storageId:", storageId);

      // Create the post
      await createPost({ storageId, caption });

      setSelectedImage(null);
      setCaption("");

      router.push("/(tabs)");
    } catch (error) {
      console.error("Error sharing post:", error);
      alert("Failed to share post. Please try again.");
    } finally {
      setIsSharing(false);
    }
  };

  const renderNoSelectedImage = () => {
    if (!selected_image) {
      return (
        <View className="flex-1 w-full bg-background">
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-surface">
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text className="text-lg font-semibold text-white">New Post</Text>
            <View className="w-7" />
          </View>

          <TouchableOpacity
            className="flex-1 justify-center items-center gap-3"
            onPress={pickImage}
          >
            <Ionicons name="image-outline" size={48} color={COLORS.grey} />
            <Text className="text-base text-gray-400">
              Tap to select an image
            </Text>
          </TouchableOpacity>
        </View>
      );
    }
  };

  const renderSelectedImage = () => {
    if (selected_image) {
      return (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 w-full bg-background"
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-surface">
            <TouchableOpacity
              onPress={() => {
                setSelectedImage(null);
                setCaption("");
              }}
              disabled={is_sharing}
            >
              <Ionicons
                name="close-outline"
                size={28}
                color={is_sharing ? COLORS.grey : COLORS.white}
              />
            </TouchableOpacity>

            <Text className="text-lg font-semibold text-white">New Post</Text>

            <TouchableOpacity
              className={`px-3 py-1.5 min-w-[60px] items-center justify-center rounded ${
                is_sharing || !selected_image ? "opacity-50" : ""
              }`}
              disabled={is_sharing || !selected_image}
              onPress={handleShare}
            >
              {is_sharing ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <Text className="text-primary text-base font-semibold">
                  Share
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            bounces={false}
            keyboardShouldPersistTaps="handled"
            contentOffset={{ x: 0, y: 100 }}
          >
            <View className={`${is_sharing ? "opacity-70" : ""} flex-1`}>
              <View
                className="w-full"
                style={{ height: width, backgroundColor: COLORS.surface }}
              >
                <Image
                  source={{ uri: selected_image }}
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                  placeholder={{ blurhash: "LEHC4WWB2yk8pyoJadR*.7kCMdnj" }}
                />
                <TouchableOpacity
                  onPress={pickImage}
                  disabled={is_sharing}
                  className="absolute bottom-4 right-4 bg-black/75 flex-row items-center px-2.5 py-2 rounded-lg"
                >
                  <Ionicons
                    name="image-outline"
                    size={20}
                    color={COLORS.white}
                  />
                  <Text className="ml-1.5 text-white text-sm font-medium">
                    Change
                  </Text>
                </TouchableOpacity>
              </View>

              <View className="p-4 flex-1">
                <View className="flex-row items-start">
                  <Image
                    source={{ uri: user?.imageUrl }}
                    style={{ width: 36, height: 36, borderRadius: 18 }}
                    contentFit="cover"
                  />
                  <TextInput
                    className="flex-1 text-white text-base pt-2 min-h-[40px]"
                    placeholder="Write a caption..."
                    placeholderTextColor={COLORS.grey}
                    multiline
                    value={caption}
                    onChangeText={setCaption}
                    editable={!is_sharing}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      );
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-surface">
      {renderNoSelectedImage()}
      {renderSelectedImage()}
    </View>
  );
};

export default CreateScreen;
