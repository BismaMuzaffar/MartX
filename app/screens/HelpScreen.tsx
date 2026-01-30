import ScreenHeader from "@/components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Linking,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HelpScreen() {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const isLargeScreen = isWeb && width >= 768;

  const helpOptions = [
    {
      id: "1",
      label: "Email Support",
      icon: "mail-outline",
      action: () => Linking.openURL("mailto:support@example.com"),
    },
    {
      id: "2",
      label: "Call Us",
      icon: "call-outline",
      action: () => Linking.openURL("tel:+123456789"),
    },
    {
      id: "3",
      label: "Visit FAQ",
      icon: "help-circle-outline",
      action: () => Linking.openURL("https://example.com/faq"),
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Help Center" />

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {helpOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              onPress={option.action}
              style={{
                backgroundColor: "#fafafa",
                width: isLargeScreen ? "48%" : "100%",
              }}
              className="flex-row justify-between items-center p-4  rounded-xl mb-4"
            >
              <View className="flex-row items-center">
                <Ionicons name={option.icon as any} size={22} color="#FF5A5F" />
                <Text className="text-base font-semibold text-gray-800 ml-3">
                  {option.label}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
