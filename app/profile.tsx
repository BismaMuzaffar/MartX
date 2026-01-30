import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomBar from "../components/BottomBar";

export default function ProfileScreen() {
  const isWeb = Platform.OS === "web";

  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const router = useRouter();
  const [profile, setProfile] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const Style = {
    menuItem: "flex-row items-center border-b border-[#f0f0f0] p-4",
    menuText: "text-[16px] ml-3 flex-1 text-[#333]",
  };

  const loadProfile = async () => {
    try {
      const json = await AsyncStorage.getItem("@current_user");
      if (json) {
        setProfile(JSON.parse(json));
      } else {
        setProfile(null);
      }
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleLogout = async () => {
    if (isWeb) {
      const confirmed = window.confirm("Are you sure you want to log out?");
      if (confirmed) {
        await AsyncStorage.setItem("@is_logged_in", "false");
        await AsyncStorage.removeItem("@current_user");
        router.replace("/screens/Auth/LoginScreen");
      }
    } else {
      Alert.alert("Logout", "Are you sure you want to log out?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.setItem("@is_logged_in", "false");
            await AsyncStorage.removeItem("@current_user");
            router.replace("/screens/Auth/LoginScreen");
          },
        },
      ]);
    }
  };
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        <View className={`w-full ${isLargeScreen ? "max-w-5xl mx-auto" : ""}`}>
          {/* Profile Info */}
          <View className="flex-row items-center p-4 bg-[#f9f9f9] border-b border-[#eee]">
            <Image
              style={{ width: 70, height: 70, borderRadius: 35 }}
              source={{
                uri: profile
                  ? `https://i.pravatar.cc/150?u=${profile.email}`
                  : "https://i.pravatar.cc/150?img=12",
              }}
            />
            <View className="ml-3">
              <Text className="text-[18px] text-[#333] font-[700px]">
                {profile ? profile.name : "User"}
              </Text>
              <Text className="text-[14px] text-[#666]">
                {profile
                  ? profile.email
                  : "Please login to see account details"}
              </Text>
            </View>
            <TouchableOpacity
              className="ml-auto"
              onPress={() => {
                if (!profile) {
                  router.replace("/screens/Auth/LoginScreen" as any);
                } else {
                  router.replace("/screens/ProfileEdit" as any);
                }
              }}
            >
              <Ionicons name="create-outline" size={20} color="#FF5A5F" />
            </TouchableOpacity>
          </View>

          {/* Menu */}
          <View className="mt-6 mx-4 flex flex-row flex-wrap">
            {[
              {
                name: "My Orders",
                icon: "receipt-outline",
                screen: "/screens/OrdersScreen",
              },
              {
                name: "Wishlist",
                icon: "heart-outline",
                screen: "/screens/WishlistScreen",
              },
              {
                name: "Addresses",
                icon: "location-outline",
                screen: "/screens/AddressScreen",
              },
              {
                name: "Payment Methods",
                icon: "card-outline",
                screen: "/screens/PaymentScreen",
              },
              {
                name: "Settings",
                icon: "settings-outline",
                screen: "/screens/SettingsScreen",
              },
              {
                name: "Help Center",
                icon: "help-circle-outline",
                screen: "/screens/HelpScreen",
              },
              {
                name: profile ? "Logout" : "Login",
                icon: profile ? "log-out-outline" : "log-in-outline",
                screen: profile ? handleLogout : "/screens/Auth/LoginScreen",
              },
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                className={Style.menuItem}
                style={{
                  width: isLargeScreen ? "48%" : "100%",
                  marginRight: isLargeScreen && index % 2 === 0 ? "2%" : 0,
                  marginBottom: 10,
                }}
                onPress={() =>
                  typeof item.screen === "string"
                    ? router.push(item.screen as any)
                    : item.screen()
                }
              >
                <Ionicons name={item.icon as any} size={22} color="#FF5A5F" />
                <Text className={Style.menuText}>{item.name}</Text>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="absolute left-0 right-0 bottom-0">
        <BottomBar />
      </View>
    </SafeAreaView>
  );
}
