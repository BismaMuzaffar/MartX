import { useCategory } from "@/context/CategoryContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categories } from "../constants/categories";

export default function TopBar() {
  const router = useRouter();
  const { selected, setSelected } = useCategory();

  const handleCategoryPress = (cat: string) => {
    setSelected(cat);

    if (cat === "All") {
      router.navigate("/HomeScreen");
    } else {
      router.navigate({
        pathname: "/screens/Categories/SubCategoryScreen",
        params: { name: cat },
      });
    }
  };

  return (
    <SafeAreaView edges={["top"]} className="bg-[#FF5A5F] px-3 pb-2">
      <View className="flex-row items-center gap-4">
        <Pressable
          onPress={() => router.navigate("/screens/SearchScreen")}
          className="flex-1"
        >
          <View className="flex-row items-center h-11 rounded-full bg-white px-3 gap-2">
            <Ionicons name="search-outline" size={20} color="gray" />
            <Text className="text-sm text-gray-400">Search on MartX</Text>
          </View>
        </Pressable>
        <Text className="text-xl font-extrabold text-white">MartX</Text>
      </View>

      {/*Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-2"
      >
        <Pressable
          onPress={() => handleCategoryPress("All")}
          className={`mr-4 rounded-full px-3 py-1.5 ${selected === "All" ? "bg-white" : ""}`}
        >
          <Text
            className={`text-[14px] font-bold ${selected === "All" ? "text-[#FF5A5F]" : "text-white"}`}
          >
            All
          </Text>
        </Pressable>

        {Object.keys(categories).map((cat, i) => (
          <Pressable
            key={i}
            onPress={() => handleCategoryPress(cat)}
            className={`mr-4 rounded-full px-3 py-1.5 ${selected === cat ? "bg-white" : ""}`}
          >
            <Text
              className={`text-[14px] font-bold ${selected === cat ? "text-[#FF5A5F]" : "text-white"}`}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
