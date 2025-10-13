import { Loader } from "@/components/Loader";
import Notification from "@/components/Notifcation";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NotificationScreen: React.FC = () => {
  const notification = useQuery(api.notifications.getNotifications);

  const renderEmptyNotfication = () => (
    <View className="flex-1 justify-center items-center bg-background">
      <Ionicons name="notifications-outline" size={64} color={COLORS.primary} />
      <Text className="text-lg text-primary font-jet">
        No Nofitications Yet
      </Text>
    </View>
  );

  /* Conditional states */
  if (notification === undefined) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Loader />
      </SafeAreaView>
    );
  }

  if (notification.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        {renderEmptyNotfication()}
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 py-3 border-b border-surface w-full">
        <Text className="text-[24px] font-jet text-primary">Notifications</Text>
      </View>
      <FlatList
        data={notification}
        renderItem={({ item }) => <Notification notification={item} />}
        keyExtractor={item => item._id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={renderEmptyNotfication}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default NotificationScreen;
