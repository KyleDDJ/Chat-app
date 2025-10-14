import { COLORS } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

export default function NotificationItem({ notification }: any) {
  return (
    <View className="flex-row items-center justify-between mb-4">
      <View className="flex-1 flex-row items-center mr-2">
        <Link
          href={{
            pathname: "/user/[id]",
            params: { id: notification.sender._id },
          }}
          asChild
        >
          <TouchableOpacity>
            <Image
              source={{ uri: notification.sender.image }}
              style={{
                width: width * 0.13,
                height: width * 0.13,
                borderRadius: 25,
                marginRight: 12,
                borderWidth: 2,
                borderColor: COLORS.surface,
              }}
              placeholder={{ blurhash: "LEHC4WWB2yk8pyoJadR*.7kCMdnj" }}
              contentFit="cover"
              transition={250}
            />
            <View className="absolute -bottom-1 right-3 bg-background rounded-2xl w-6 h-6 items-center justify-center border-2 border-surface">
              {notification.type === "like" ? (
                <Ionicons name="heart" size={16} color={COLORS.red} />
              ) : notification.type === "follow" ? (
                <Ionicons
                  name="person-add"
                  size={16}
                  color={COLORS.secondary}
                />
              ) : (
                <Ionicons name="chatbubble" size={16} color={COLORS.primary} />
              )}
            </View>
          </TouchableOpacity>
        </Link>

        <View className="flex-1">
          <Link
            href={{
              pathname: "/user/[id]",
              params: { id: notification.sender._id },
            }}
            asChild
          >
            <TouchableOpacity>
              <Text className="text-white font-semibold mb-1 text-l">
                {notification.sender.username}
              </Text>
              <Text className="text-gray-400 text-sm font-semibold mb-2">
                {notification.type === "follow"
                  ? "started following you."
                  : notification.type === "like"
                    ? "liked your post."
                    : `commented: "${notification.comment}"`}
              </Text>
            </TouchableOpacity>
          </Link>
          <Text className="text-gray-600 text-[12px]">
            {formatDistanceToNow(notification._creationTime, {
              addSuffix: true,
            })}
          </Text>
        </View>
      </View>
      {notification.post && (
        <Image
          source={{ uri: notification.post.imageUrl }}
          style={{ width: width * 0.14, height: width * 0.14, borderRadius: 8 }}
          contentFit="cover"
          transition={250}
          placeholder={{ blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj" }}
        />
      )}
    </View>
  );
}
