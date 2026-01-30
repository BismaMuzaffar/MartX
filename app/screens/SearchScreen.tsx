import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  const dummyData = [
    { id: 1, name: "Womens" },
    { id: 2, name: "Mens" },
    { id: 3, name: "Beauty" },
    { id: 4, name: "Electronics" },
    { id: 5, name: "Groceries" },
    { id: 6, name: "Appliances" },
    { id: 7, name: "Sports" },
    { id: 8, name: "Books" },
  ];

  const filteredData = dummyData.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <SafeAreaView className="flex-1 bg-white items-center">
      <View className="w-full max-w-3xl px-4 py-2 border-b border-gray-200">
        <View className="flex-row items-center rounded-xl mt-4 px-4 h-12 border border-gray-200 bg-gray-100">
          <Ionicons name="search" size={20} color="#777" />
          <TextInput
            placeholder="Search categories..."
            className="flex-1 mx-2 text-base text-gray-800"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <Pressable onPress={() => setSearchText("")}>
              <Ionicons name="close-circle" size={20} color="#888" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Search Results */}
      <View className="flex-1 w-full max-w-3xl px-4 mt-4">
        {searchText.length > 0 ? (
          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Pressable
                className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100"
                android_ripple={{ color: "#f0f0f0" }}
                onPress={() =>
                  router.replace({
                    pathname: "/screens/Categories/SubCategoryScreen",
                    params: { name: item.name },
                  })
                }
              >
                <Text className="text-[16px] text-gray-800 font-medium">
                  {item.name
                    .split(new RegExp(`(${searchText})`, "gi"))
                    .map((part, index) =>
                      part.toLowerCase() === searchText.toLowerCase() ? (
                        <Text
                          key={index}
                          className="text-[#FF5A5F] font-semibold"
                        >
                          {part}
                        </Text>
                      ) : (
                        <Text key={index}>{part}</Text>
                      ),
                    )}
                </Text>
              </Pressable>
            )}
            ListEmptyComponent={
              <View className="flex-1 justify-center items-center mt-10">
                <Ionicons
                  name="search-circle-outline"
                  size={50}
                  color="#D1D5DB"
                />
                <Text className="text-gray-400 text-[15px] text-center mt-2">
                  No results found
                </Text>
              </View>
            }
          />
        ) : (
          <View className="border-t border-gray-300 pt-3">
            <Text className="text-gray-700 font-medium text-[15px] mb-2">
              Popular Categories
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {dummyData.slice(0, 5).map((item) => (
                <Pressable
                  key={item.id}
                  className="bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm"
                  style={{
                    shadowColor: "#000",
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1,
                  }}
                  onPress={() =>
                    router.replace({
                      pathname: "/screens/Categories/SubCategoryScreen",
                      params: { name: item.name },
                    })
                  }
                >
                  <Text className="text-gray-800 text-[13px] font-medium">
                    {item.name}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
