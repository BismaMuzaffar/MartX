import { useLocalSearchParams } from "expo-router";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import AppLayout from "../../../components/AppLayout";
import BottomBar from "../../../components/BottomBar";
import PriceTag from "../../../components/PriceTag";
import { Product, productData } from "../../../constants/productData";

export default function CategoryScreen() {
  const { parent, subsub } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const isWebLarge = width >= 768;

  let products: Product[] = [];

  if (parent && subsub) {
    const parentCategory = productData[parent as string];
    if (parentCategory) {
      const subCategory = parentCategory[subsub as string];

      if (Array.isArray(subCategory)) {
        products = subCategory;
      } else {
        // If it's an object (nested subsub categories), flatten all products
        products = Object.values(subCategory || {}).flat();
      }
    }
  }

  return (
    <AppLayout>
      {products.length === 0 ? (
        <Text className="text-base text-gray-500">
          No products found for {subsub}
        </Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={isWebLarge ? 4 : 2}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 12,
          }}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              className="flex-1 bg-white rounded-xl border border-gray-100 overflow-hidden"
              style={{
                flexBasis: isWebLarge ? "23%" : "48%",
                maxWidth: isWebLarge ? "23%" : "48%",
                marginHorizontal: 4,
              }}
            >
              <Image
                source={item.image}
                style={{ width: "100%", height: 180, resizeMode: "cover" }}
              />

              <View className="p-2.5">
                <Text
                  numberOfLines={2}
                  className="text-sm font-semibold text-gray-900 text-left"
                >
                  {item.name}
                </Text>

                {"price" in item && (
                  <PriceTag
                    price={(item as any).price}
                    originalPrice={(item as any).originalPrice}
                  />
                )}
              </View>
            </TouchableOpacity>
          )}
        />
      )}
      <View className="absolute left-0 right-0 bottom-0">
        <BottomBar />
      </View>
    </AppLayout>
  );
}
