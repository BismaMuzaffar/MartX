import BottomBar from "@/components/BottomBar";
import TopBar from "@/components/TopBar";
import { Slot, usePathname } from "expo-router";
import { View } from "react-native";

export default function TabsLayout() {
  const pathname = usePathname();

  //  Show TopBar only on Home + Explore
  const isHomeOrExplore =
    pathname === "/(tabs)" || pathname === "/(tabs)/explore";

  // Hide BottomBar only on special cases (auth, checkout, etc.)
  const hideBottomBar =
    pathname.startsWith("/auth") || pathname.startsWith("/checkout");

  return (
    <View className="flex-1 bg-white">
      {/* Top bar only for Home + Explore */}
      {isHomeOrExplore && <TopBar />}

      {/* Actual Screen content */}
      <View className="flex-1">
        <Slot />
      </View>

      {/* Bottom bar visible everywhere except special cases */}
      {!hideBottomBar && <BottomBar />}
    </View>
  );
}
