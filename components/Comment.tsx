import { formatDistanceToNow } from "date-fns";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface Comment {
  content: string;
  _creationTime: number;
  user: {
    fullname: string;
    image: string;
  };
}

export default function Comment({ comment }: { comment: Comment }) {
  return (
    <View className="flex-row px-4 py-3">
      <Image
        source={{ uri: comment.user.image }}
        className="w-10 h-10 rounded-full mr-3"
      />
      <View className="flex-1">
        <View className="bg-surface_light gap-1 rounded-xl px-3 py-2">
          <Text className="text-white font-medium mb-1">
            {comment.user.fullname}
          </Text>
          <Text className="text-white text-base leading-5">
            {comment.content}
          </Text>
        </View>
        <View className="flex-row gap-4 mt-1 ml-3">
          <Text className="text-gray-400 text-xs mt-1">
            {formatDistanceToNow(comment._creationTime, { addSuffix: true })}
          </Text>
          <TouchableOpacity>
            <Text className="text-gray-400 text-based mt-1">Like</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text className="text-gray-400 text-based mt-1">Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
