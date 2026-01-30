import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRIMARY_COLOR = "#FF5A5F";

const tabs = [
  { name: "Home", icon: { active: "home", inactive: "home-outline" }, route: "/HomeScreen" },
  { name: "Categories", icon: { active: "grid", inactive: "grid-outline" }, route: "/categories" },
  { name: "Cart", icon: { active: "cart", inactive: "cart-outline" }, route: "/cart" },
  { name: "Profile", icon: { active: "person", inactive: "person-outline" }, route: "/profile" },
] as const;

export default function BottomBar() {
  const router = useRouter();
  const currentPath = usePathname();
  const { cartCount } = useCart();

  return (
    <SafeAreaView edges={["bottom"]} className="bg-white">
      <View className="flex-row h-[60px] items-center justify-around border-t border-gray-200 bg-white">
        {tabs.map((tab, i) => {
          const active =
            tab.name === "Home"
              ? currentPath.startsWith("/HomeScreen")
              : currentPath === tab.route;

          return (
            <Pressable
              key={i}
              onPress={() => router.navigate(tab.route as any)}
              className="flex-1 items-center justify-center"
              style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
            >
              <View className="relative">
                <Ionicons
                  name={active ? tab.icon.active : tab.icon.inactive}
                  size={24}
                  color={active ? PRIMARY_COLOR : "gray"}
                />

                {/* Cart Badge */}
                {tab.name === "Cart" && cartCount > 0 && (
                  <View className="absolute -top-1 -right-3 min-w-[18px] rounded-full bg-[#FF5A5F] px-1.5 py-0.5 items-center justify-center">
                    <Text className="text-[10px] font-bold text-white">
                      {cartCount}
                    </Text>
                  </View>
                )}
              </View>

              <Text className={`mt-0.5 text-sm font-medium ${ active ? "text-[#FF5A5F]" : "text-gray-500" }`}
              >
                {tab.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
