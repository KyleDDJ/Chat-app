import { Image, Text, TouchableOpacity, View } from "react-native";

type Story = {
  id: string;
  username: string;
  avatar: string;
  hasStory: boolean;
};

export default function Story({ story }: { story: Story }) {
  return (
    <TouchableOpacity className="items-center mx-2 w-18">
      <View
        className={`w-17 h-17 rounded-full p-1 mb-1.5 border-2 ${
          story.hasStory
            ? "border-primary bg-background"
            : "border-grey bg-background"
        }`}
      >
        <Image
          source={{ uri: story.avatar }}
          className="w-16 h-16 rounded-full border-2 border-background"
        />
      </View>
      <Text className="text-[11px] text-white text-center">
        {story.username}
      </Text>
    </TouchableOpacity>
  );
}
