import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
  title?: string;
  showBack?: boolean;
  children?: React.ReactNode;
}

export default function ScreenHeader({ title = "", showBack = true, children }: Props) {
  const router = useRouter();
  const formattedTitle = title.charAt(0).toUpperCase() + title.slice(1);

  return (
    <View className="p-4 border-b border-[#eee] bg-[#f9f9f9]">
      <View className="flex-row items-center">
        {/*Back button always visible if showBack is true */}
        {showBack && (
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
        )}

        {/* If children exist, show them instead of title */}
        {children ? (
          <View className="flex-1">{children}</View>
        ) : (
          <Text className="flex-1 text-[18px] font-bold">{formattedTitle}</Text>
        )}
      </View>
    </View>
  );
}
