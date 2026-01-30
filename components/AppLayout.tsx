import TopBar from "@/components/TopBar";
import { ReactNode } from "react";
import { View } from "react-native";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <View className="flex-1 bg-white">
      <TopBar />
      <View className="flex-1 pt-0 pb-0">{children}</View>
    </View>
  );
}
