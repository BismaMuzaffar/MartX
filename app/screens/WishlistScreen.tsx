import PriceTag from "@/components/PriceTag";
import ScreenHeader from "@/components/ScreenHeader";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

export default function WishlistScreen() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const router = useRouter();

  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const numColumns = isWeb && width >= 768 ? 2 : 1;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Wishlist" />

      {wishlist.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Ionicons name="heart-outline" size={60} color="#ccc" />
          <Text className="text-gray-400 mt-2">Your wishlist is empty</Text>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={
            numColumns > 1
              ? { justifyContent: "flex-start", marginHorizontal: 12, gap: 12 }
              : undefined
          }
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item, index }) => (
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
                marginRight: numColumns > 1 && index % 2 === 0 ? 6 : 6,
                marginLeft: numColumns > 1 && index % 2 === 1 ? 6 : 6,
              }}
            >
              <TouchableOpacity
                className="flex-row items-start bg-[#fafafa]  rounded-xl mb-3"
                activeOpacity={0.8}
                onPress={() =>
                  router.push(
                    `/screens/Categories/ProductDetail?productId=${item.id}`,
                  )
                }
              >
                <Image
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: 12,
                  }}
                  source={item.image}
                />
                <View className="flex-1 ml-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-800 font-semibold text-[16px] flex-1">
                      {item.name}
                    </Text>

                    {/* Remove from Wishlist */}
                    <TouchableOpacity
                      onPress={() => toggleWishlist(item)}
                      className="p-1"
                    >
                      <Ionicons name="heart" size={22} color="red" />
                    </TouchableOpacity>
                  </View>

                  <PriceTag
                    price={item.price}
                    originalPrice={item.originalPrice}
                  />

                  <View className="flex-row items-center mt-1.5">
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text className="text-gray-600 text-[12px] ml-1">4.5</Text>
                    <Text className="text-gray-400 text-[12px] ml-2">
                      • 1.2k sold
                    </Text>
                  </View>

                  <TouchableOpacity
                    className="mt-3 bg-[#FF5A5F] py-2 px-4 rounded-full self-start"
                    onPress={() => {
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        originalPrice: item.originalPrice,
                        image: item.image,
                        quantity: 1,
                      });
                      Toast.show({
                        type: "success",
                        text1: "Added to Cart",
                        text2: `${item.name} added successfully!`,
                      });
                    }}
                  >
                    <Text className="text-white text-[13px] font-semibold">
                      Add to Cart
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
