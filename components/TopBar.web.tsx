import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { categories } from "../constants/categories";
import { subCategoryImages } from "../constants/subcategoryImages";

export default function TopBarWeb() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  return (
    <View className="bg-[#FF5A5F]">
      <View className="flex-row justify-end px-2.5 py-1.5">
        <TouchableOpacity
          onPress={() => router.push("/screens/Auth/LoginScreen")}
        >
          <Text className="text-white font-semibold ml-2">Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="ml-3"
          onPress={() => router.push("/screens/Auth/SignUpScreen")}
        >
          <Text className="text-white font-semibold ml-2">SignUp</Text>
        </TouchableOpacity>
      </View>

      {/* Categories + Search + Logo + Cart */}
      <View className="flex-row items-center px-2.5 pb-2">
        <TouchableOpacity
          className="bg-[orange] px-3.5 py-2.5 rounded mr-5"
          onPress={() => setMenuVisible(true)}
        >
          <Text className="text-white font-bold">Categories</Text>
        </TouchableOpacity>

        <Pressable
          onPress={() => router.navigate("/screens/SearchScreen")}
          className="flex-1 bg-white rounded-full px-3 h-11 gap-2 max-w-[50%]"
        >
          <View className="flex-row items-center flex-1">
            <Ionicons name="search-outline" size={20} color="gray" />
            <Text className="text-sm text-gray-400 ml-2">Search on MartX</Text>
          </View>
        </Pressable>

        <Text className="text-white font-bold text-lg ml-2.5">MartX</Text>
        <TouchableOpacity className="ml-2.5">
          <Ionicons name="cart" size={22} color="white" />
        </TouchableOpacity>
      </View>

      {/* Categories Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={menuVisible}
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          className="absolute inset-0 bg-black bg-opacity-40"
          onPress={() => setMenuVisible(false)}
        />

        <View className="absolute top-20 left-[10%] right-[10%] flex-row bg-white rounded shadow-lg overflow-hidden">
          <View className="w-[220px] bg-[#f9f9f9] py-2">
            {Object.keys(categories).map((cat) => (
              <TouchableOpacity
                className={`px-3.5 py-3 ${selectedCat === cat ? "bg-gray-200" : ""}`}
                key={cat}
                onPress={() => setSelectedCat(cat)}
              >
                <Text className="text-[#222] font-semibold">{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="flex-1 py-3.5 px-4">
            {selectedCat ? (
              <>
                <Text className="font-bold text-[16px] mb-2.5 text-[#222]">
                  {selectedCat}
                </Text>
                {categories[selectedCat].map((sub) => (
                  <TouchableOpacity
                    key={sub}
                    className="flex-row items-center py-2"
                    onPress={() => {
                      setMenuVisible(false);
                      // Push correct params
                      router.push(
                        `/screens/Categories/CategoryScreen?parent=${encodeURIComponent(selectedCat)}&subsub=${encodeURIComponent(sub)}`,
                      );
                    }}
                  >
                    <Image
                      source={
                        subCategoryImages[sub] || subCategoryImages.default
                      }
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 6,
                        marginRight: 10,
                      }}
                      resizeMode="cover"
                    />

                    <Text className="text-[#111] text-[14px]">{sub}</Text>
                  </TouchableOpacity>
                ))}
              </>
            ) : (
              <Text className="text-gray-500">Select a category from left</Text>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
