import { Loader } from "@/components/Loader";
import Notif from "@/components/Notif";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { SectionList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NotificationScreen: React.FC = () => {
  const notification = useQuery(api.notifications.getNotifications);

  const renderEmptyNotification = () => (
    <View className="flex-1 justify-center items-center bg-background">
      <Ionicons name="notifications-outline" size={64} color={COLORS.primary} />
      <Text className="text-lg text-primary font-jet">
        No Notifications Yet
      </Text>
    </View>
  );

  if (notification === undefined) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Loader />
      </SafeAreaView>
    );
  }

  const sections = [];

  if (notification.today && notification.today.length > 0) {
    sections.push({
      title: "Today",
      data: notification.today,
    });
  }

  if (notification.old && notification.old.length > 0) {
    sections.push({
      title: "Yesterday",
      data: notification.old,
    });
  }

  if (sections.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        {renderEmptyNotification()}
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 py-3 border-b border-surface w-full">
        <Text className="text-[24px] font-jet text-white">Notifications</Text>
      </View>
      <SectionList
        sections={sections}
        renderItem={({ item }) => <Notif notification={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <View className="px-4 py-3 bg-background">
            <Text className="text-lg font-semibold text-gray-400">{title}</Text>
          </View>
        )}
        keyExtractor={item => item._id}
        contentContainerStyle={{ paddingBottom: 16 }}
        stickySectionHeadersEnabled={true}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default NotificationScreen;
