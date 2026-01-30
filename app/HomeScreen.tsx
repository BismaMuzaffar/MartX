import BottomBar from "@/components/BottomBar";
import PriceTag from "@/components/PriceTag";
import TopBar from "@/components/TopBar";
import { productData } from "@/constants/productData";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const isWebLarge = width >= 768;
  const numColumns = isWebLarge ? 4 : 2;

  // Get ALL products from productData
  const allProducts = Object.values(productData).flatMap((category: any) =>
    Object.values(category).flatMap((sub: any) =>
      Array.isArray(sub) ? sub : Object.values(sub).flat(),
    ),
  );

  return (
    <View className="flex-1 bg-white">
      <TopBar />

      {/* All Products */}
      <FlatList
        data={allProducts}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 18,
          paddingHorizontal: 0,
        }}
        contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 60 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 mx-[6px] bg-white rounded-xl overflow-hidden border border-[#f0f0f0] shadow-md"
            style={{
              flexBasis: isWebLarge ? "23%" : "48%",
              maxWidth: isWebLarge ? "23%" : "48%",
            }}
            onPress={() =>
              router.push({
                pathname: "/screens/Categories/ProductDetail",
                params: { productId: item.id },
              })
            }
          >
            <Image
              style={{ width: "100%", height: 180, resizeMode: "cover" }}
              source={item.image}
            />
            <View className="p-2.5">
              <Text
                className="text-[#333] text-[15px] font-[600]"
                numberOfLines={2}
              >
                {item.name}
              </Text>
              <PriceTag
                price={(item as any).price || 0}
                originalPrice={(item as any).originalPrice}
              />

              <View className="flex-row items-center mt-1.5 ">
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text className="text-[#555] text-[12px] ml-1.5">4.5</Text>
                <Text className="text-[#888] text-[12px] ml-2.5">
                  1.2k sold
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
      <BottomBar />
    </View>
  );
}
