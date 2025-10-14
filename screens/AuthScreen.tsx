/**
 * DOCU: AuthScreen component handles user authentication via Google SSO.
 * It integrates with Clerk's SSO and routes authenticated users to the main
 * app tabs. Provides a visually centered login UI with branding and background.
 *
 * Last Updated At: October 14, 2025
 * @author Kyle
 */

import { COLORS } from "@/constants/Colors";
import { useSSO } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");

const AuthScreen: React.FC = () => {
  /**
   * DOCU: Initializes Clerk SSO functionality.
   * Provides startSSOFlow function to trigger OAuth with Google.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  /**
   * DOCU: Handles Google OAuth sign-in.
   * Initiates the SSO flow and sets the active session if successful.
   * Navigates the user to the main tabs screen after authentication.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
      });

      if (setActive && createdSessionId) {
        setActive({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (error) {
      console.error("OAuth error:", error);
    }
  };

  /**
   * DOCU: Main render output of AuthScreen.
   * Renders branding, background image, and Google sign-in button.
   *
   * Last Updated At: October 14, 2025
   * @author Kyle
   */
  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.background }}>
      {/* Branding Header */}
      <View style={{ marginTop: height * 0.12, alignItems: "center" }}>
        <View
          className="w-15 h-15 rounded-xl justify-center items-center mb-5"
          style={{ backgroundColor: COLORS.semi_transparent_green }}
        >
          <Ionicons name="leaf" size={32} color={COLORS.primary} />
        </View>
        <Text
          className="text-[42px] font-bold mb-2 tracking-[0.5px]"
          style={{ color: COLORS.primary, fontFamily: "JetBrainsMono-Medium" }}
        >
          Agsasao
        </Text>
        <Text
          className="text-[16px] lowercase tracking-[1px]"
          style={{ color: COLORS.grey }}
        >
          don't miss anything
        </Text>
      </View>

      {/* Illustration / Background Image */}
      <View className="flex-1 justify-center items-center px-10">
        <Image
          source={require("@/assets/background/auth-bg-2.png")}
          className="w-[75%] h-[75%] max-h-[280px]"
          resizeMode="cover"
        />
      </View>

      {/* Google Sign-In Button */}
      <View className="w-full px-6 pb-10 items-center">
        <TouchableOpacity
          className="flex-row items-center justify-center bg-white py-4 px-6 rounded-xl mb-5 w-full max-w-[300px] shadow-lg"
          style={{
            shadowColor: COLORS.background,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
            elevation: 5,
          }}
          onPress={handleGoogleSignIn}
          activeOpacity={0.9}
        >
          <View className="w-6 h-6 justify-center items-center mr-3">
            <Ionicons name="logo-google" size={20} color={COLORS.surface} />
          </View>
          <Text
            className="text-[16px] font-semibold"
            style={{ color: COLORS.surface }}
          >
            Continue with Google
          </Text>
        </TouchableOpacity>

        <Text
          className="text-center text-[12px] max-w-[280px]"
          style={{ color: COLORS.grey }}
        >
          By continuing, you agree to our Terms and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

export default AuthScreen;
