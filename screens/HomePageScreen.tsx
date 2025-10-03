import { useAuth } from "@clerk/clerk-expo";
import { Text, TouchableOpacity, View } from "react-native";

const HomeScreen: React.FC = () => {
  const { signOut } = useAuth();

  return (
    <View className="flex-1 items-center bg-surface  justify-center">
      <TouchableOpacity
        onPress={() => signOut()}
        className="rounded-2xl bg-red px-6 py-2"
      >
        <Text className="text-xl font-bold text-white">Signout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
