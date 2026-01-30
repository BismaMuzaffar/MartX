import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import AppLayout from "../../../components/AppLayout";
import BottomBar from "../../../components/BottomBar";
import PriceTag from "../../../components/PriceTag";
import Section from "../../../components/Section";
import { productData } from "../../../constants/productData";
import { subCategoryImages } from "../../../constants/subcategoryImages";

export default function SubCategoryScreen() {
  const { name } = useLocalSearchParams();
  const router = useRouter();

  const { width } = useWindowDimensions();
  const isWebLarge = width >= 768;

  const category = productData[name as string] || {};
  const subCategories = Object.keys(category);

  const [selectedSub, setSelectedSub] = useState("All");
  const [selectedSubSub, setSelectedSubSub] = useState("All");

  // Get products safely
  const getProducts = () => {
    if (selectedSub === "All") {
      return Object.values(category).flatMap((sub) =>
        Array.isArray(sub) ? sub : Object.values(sub).flat(),
      );
    }
    const subCategory = category[selectedSub];
    if (!subCategory) return [];

    if (selectedSubSub === "All") {
      return Array.isArray(subCategory)
        ? subCategory
        : Object.values(subCategory).flat();
    }
    return Array.isArray(subCategory) ? [] : subCategory[selectedSubSub] || [];
  };

  const products = getProducts();
  const subSubCategories =
    selectedSub !== "All" && !Array.isArray(category[selectedSub])
      ? Object.keys(category[selectedSub] || {})
      : [];

  return (
    <View className="flex-1 bg-white">
      <AppLayout>
        <Section>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 9, paddingHorizontal: 5 }}
          >
            {/* Default All */}
            <TouchableOpacity
              className="items-center mr-4"
              onPress={() => {
                setSelectedSub("All");
                setSelectedSubSub("All");
              }}
            >
              <View
                className={`w-[70px] h-[70px] rounded-full border-2 bg-[#f9f9f9] items-center justify-center overflow-hidden shadow-sm ${
                  selectedSub === "All"
                    ? "border-[#FF5A5F]"
                    : "border-transparent"
                }`}
              >
                <Image
                  source={require("../../../assets/images/fashion/fashion3.jpg")}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="cover"
                />
              </View>
              <Text
                className={`mt-1.5 ${
                  selectedSub === "All"
                    ? "text-[#FF5A5F] font-semibold"
                    : "text-black"
                }`}
              >
                All
              </Text>
            </TouchableOpacity>

            {/* Other SubCategories */}
            {subCategories.map((sub, i) => (
              <TouchableOpacity
                className="items-center mr-4"
                key={i}
                onPress={() => {
                  setSelectedSub(sub);
                  setSelectedSubSub("All");
                }}
              >
                <View
                  className={`w-[70px] h-[70px] rounded-full border-2 bg-[#f9f9f9] items-center justify-center overflow-hidden shadow-sm ${
                    selectedSub === sub
                      ? "border-[#FF5A5F]"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    source={subCategoryImages[sub] || subCategoryImages.default}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="cover"
                  />
                </View>
                <Text
                  className={`mt-1.5 text-center flex-wrap w-[80px] ${
                    selectedSub === sub
                      ? "text-[#FF5A5F] font-semibold"
                      : "text-black font-normal"
                  }`}
                >
                  {sub}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Section>

        {/* Sub-Sub Category Scroll */}
        <Section>
          <View className="border-t border-gray-200 pt-2.5">
            {selectedSub !== "All" && subSubCategories.length > 0 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  alignItems: "center",
                  paddingHorizontal: 10,
                }}
              >
                {/* All option */}
                <TouchableOpacity onPress={() => setSelectedSubSub("All")}>
                  <View
                    className={`h-8 px-4 rounded-full justify-center items-center mr-2.5 ${
                      selectedSubSub === "All" ? "bg-[#FF5A5F]" : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`text-[14px] font-medium ${
                        selectedSubSub === "All" ? "text-white" : "text-black"
                      }`}
                    >
                      All
                    </Text>
                  </View>
                </TouchableOpacity>

                {subSubCategories.map((item, i) => (
                  <TouchableOpacity
                    key={i}
                    onPress={() => setSelectedSubSub(item)}
                  >
                    <View
                      className={`h-8 px-4 rounded-full justify-center items-center mr-2.5 ${
                        selectedSubSub === item ? "bg-[#FF5A5F]" : "bg-gray-100"
                      }`}
                    >
                      <Text
                        className={`text-[14px] font-medium ${
                          selectedSubSub === item ? "text-white" : "text-black"
                        }`}
                      >
                        {item}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        </Section>

        {/* Products */}
        <Section>
          {products.length === 0 ? (
            <View className="items-center justify-center mt-12">
              <Ionicons name="bag-outline" size={50} color="#ccc" />
              <Text className="mt-2 text-gray-500 text-[16px]">
                No products found
              </Text>
            </View>
          ) : (
            <FlatList
              data={products}
              keyExtractor={(item) => item.id}
              numColumns={isWebLarge ? 4 : 2}
              columnWrapperStyle={{
                justifyContent: "space-between",
                marginBottom: 18,
              }}
              contentContainerStyle={{
                paddingHorizontal: 8,
                paddingBottom: 160,
              }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className="flex-1 bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm"
                  style={{
                    flexBasis: isWebLarge ? "23%" : "48%",
                    maxWidth: isWebLarge ? "23%" : "48%",
                    marginHorizontal: 4,
                  }}
                  onPress={() =>
                    router.push({
                      pathname: "/screens/Categories/ProductDetail",
                      params: { productId: item.id },
                    })
                  }
                >
                  <Image
                    source={item.image}
                    style={{ width: "100%", height: 180, resizeMode: "cover" }}
                  />

                  <View className="p-2.5">
                    <Text
                      className="font-semibold text-[15px] text-[#333]"
                      numberOfLines={2}
                    >
                      {item.name}
                    </Text>

                    <PriceTag
                      price={(item as any).price || 0}
                      originalPrice={(item as any).originalPrice}
                    />

                    <View className="flex-row items-center mt-1.5">
                      <Ionicons name="star" size={14} color="#FFD700" />
                      <Text className="text-[12px] text-[#555] ml-1.5">
                        4.5
                      </Text>
                      <Text className="text-[12px] text-[#888] ml-2.5">
                        1.2k sold
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
        </Section>
      </AppLayout>

      <BottomBar />
    </View>
  );
}
