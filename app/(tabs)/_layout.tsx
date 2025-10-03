import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="index"
      //   screenOptions={{
      //     tabBarActiveTintColor: COLORS.white,
      //     tabBarInactiveTintColor: COLORS.gray400,
      //     tabBarStyle: {
      //       position: "absolute",
      //       bottom: 0,
      //       left: 0,
      //       right: 0,
      //       borderTopLeftRadius: 30,
      //       borderTopRightRadius: 30,
      //       backgroundColor: COLORS.leafy_green2,
      //       height: 75,
      //       borderTopWidth: 0,
      //       paddingBottom: 5,
      //       elevation: 5,
      //     },
      //     tabBarItemStyle: {
      //       paddingTop: 12,
      //       paddingBottom: 5,
      //     },
      //     tabBarLabelStyle: {
      //       marginTop: 4,
      //       fontSize: 12,
      //     },
      //   }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", headerShown: false }}
      />
      <Tabs.Screen
        name="bookmark"
        options={{ title: "Bookmark", headerShown: false }}
      />
      <Tabs.Screen
        name="create"
        options={{ title: "Create", headerShown: false }}
      />
      <Tabs.Screen
        name="notification"
        options={{ title: "Notif", headerShown: false }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profile", headerShown: false }}
      />
    </Tabs>
  );
}
