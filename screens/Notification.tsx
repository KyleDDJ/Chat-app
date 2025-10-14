/**
 * DOCU: Notification screen component for displaying user notifications.
 * Integrates with Convex backend to fetch and group notifications by date.
 *
 * Last Updated At: October 14, 2025
 * @author Kyle
 */

import { Loader } from "@/components/Loader";
import Notif from "@/components/Notif";
import { COLORS } from "@/constants/Colors";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { SectionList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NotificationScreen: React.FC = () => {
  /* Queries */
  /*
   * DOCU: Fetch all notifications using Convex query.
   * Automatically subscribes to updates via convex/react.
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  const notification = useQuery(api.notifications.getNotifications);

  /* Render Helper: Empty */
  /*
   * DOCU: Renders the UI for when there are no notifications available.
   * Displays a centered message and icon.
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  const renderEmptyNotification = () => (
    <View className="flex-1 justify-center items-center bg-background">
      <Ionicons name="notifications-outline" size={64} color={COLORS.primary} />
      <Text className="text-lg text-primary font-jet">
        No Notifications Yet
      </Text>
    </View>
  );

  /* Loading State Handler*/
  if (notification === undefined) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center">
        <Loader />
      </SafeAreaView>
    );
  }

  /* Build Notification Sections */
  /*
   * DOCU: Organizes notifications into sections (Today, Yesterday)
   * for use in SectionList rendering.
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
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

  /* Empty Section Fallback */
  if (sections.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        {renderEmptyNotification()}
      </SafeAreaView>
    );
  }

  /*
   * DOCU: Main render output for the Notification screen.
   * Displays a header and a SectionList of notifications.
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  return (
    <SafeAreaView className="flex-1 bg-background">
      {/*  Header  */}
      <View className="px-4 py-3 border-b border-surface w-full">
        <Text className="text-[24px] font-jet text-white">Notifications</Text>
      </View>

      {/*  Section List  */}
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
    </SafeAreaView>
  );
};

export default NotificationScreen;
