import ScreenHeader from "@/components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Switch,
  Text,
  View,
  useWindowDimensions
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SettingItemType = {
  id: string;
  label: string;
  icon: string;
  value: boolean;
};

export default function SettingsScreen() {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const numColumns = isWeb && width >= 768 ? 2 : 1;

  const [settings, setSettings] = useState<SettingItemType[]>([
    {
      id: "1",
      label: "Push Notifications",
      icon: "notifications-outline",
      value: true,
    },
    { id: "2", label: "Dark Mode", icon: "moon-outline", value: false },
  ]);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, value: !item.value } : item,
      ),
    );
  };

  const renderItem = ({ item }: { item: SettingItemType }) => (
    <View
      style={{
        flex: 1,
        margin: 12,
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#eee",
        backgroundColor: "#fafafa",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name={item.icon as any} size={22} color="#FF5A5F" />
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1F2937",
              marginLeft: 8,
            }}
          >
            {item.label}
          </Text>
        </View>
        <Switch
          value={item.value}
          onValueChange={() => toggleSetting(item.id)}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Settings" />

      <FlatList
        data={settings}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={numColumns}
        columnWrapperStyle={
          numColumns > 1
            ? { justifyContent: "space-between", paddingHorizontal: 12 }
            : undefined
        }
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 8 }}
      />
    </SafeAreaView>
  );
}
