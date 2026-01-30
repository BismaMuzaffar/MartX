import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomBar from "../components/BottomBar";
import { categoryImages } from "../constants/categoryImages";
import { productData } from "../constants/productData";

export default function CategoriesScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const mainCategories = Object.keys(productData);

  const numColumns =
    width >= 1200 ? 6 : width >= 900 ? 5 : width >= 600 ? 4 : 3;
  const imageSize = width >= 1200 ? 110 : width >= 600 ? 90 : 80;

  const handleCategoryPress = (category: string) => {
    router.push({
      pathname: "/screens/Categories/SubCategoryScreen",
      params: { name: category },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-between items-center px-4 py-[14px] border-b border-[#eee]">
        <Text className="text-[#333] text-[19px] font-[700px]">Categories</Text>
      </View>

      <View className="px-4 mt-7">
        <FlatList
          data={mainCategories}
          key={numColumns}
          numColumns={numColumns}
          keyExtractor={(item) => item}
          contentContainerStyle={{ paddingBottom: 24 }}
          columnWrapperStyle={
            numColumns > 1 ? { justifyContent: "space-between" } : undefined
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => handleCategoryPress(item)}
              className="items-center mb-6 flex-1"
            >
              <Image
                source={categoryImages[item] || categoryImages.default}
                style={{
                  width: imageSize,
                  height: imageSize,
                  borderRadius: imageSize / 2,
                }}
              />
              <Text className="mt-2 text-center text-[15px] text-gray-800">
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
      <View className="absolute left-0 right-0 bottom-0">
        <BottomBar />
      </View>
    </SafeAreaView>
  );
}
