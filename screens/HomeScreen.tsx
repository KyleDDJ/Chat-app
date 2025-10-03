import { Link } from "expo-router";
import { Text, View } from "react-native";

const HomeScreen: React.FC = () => {
  return (
    <View>
      <Text className="text-xl font-bold text-blue-500">HomeScreen</Text>
      <Link href={"/notification"}>Visit Notif</Link>
      <Link href={"/profile"}>Visit Profile</Link>
    </View>
  );
};

export default HomeScreen;
