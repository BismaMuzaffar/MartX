import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import PriceTag from "../../../components/PriceTag";
import ScreenHeader from "../../../components/ScreenHeader";
import { productData } from "../../../constants/productData";

export default function ProductDetail() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const insets = useSafeAreaInsets();

  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const isLargeScreen = isWeb && width >= 900;

  let product: any = null;
  Object.values(productData).forEach((category: any) => {
    Object.values(category).forEach((sub: any) => {
      const products = Array.isArray(sub) ? sub : Object.values(sub).flat();
      const found = products.find((p: any) => p.id === productId);
      if (found) product = found;
    });
  });

  if (!product) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Ionicons name="alert-circle-outline" size={50} color="#ccc" />
        <Text className="mt-2.5 text-gray-500 text-[16px]">
          Product not found
        </Text>
      </View>
    );
  }

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader />

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 140 }}>
        <View
          style={{
            flexDirection: isLargeScreen ? "row" : "column",
            gap: 24,
            maxWidth: 1100,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <Image
            source={product.image}
            style={{
              width: isLargeScreen ? "48%" : "100%",
              height: isLargeScreen ? 420 : 300,
              borderRadius: 12,
            }}
            resizeMode="cover"
          />

          {/* DETAILS */}
          <View className="flex-1">
            <View className="flex-row justify-between items-center">
              <Text className="text-[22px] font-bold text-gray-800 flex-1 pr-2">
                {product.name}
              </Text>

              <TouchableOpacity
                onPress={() => {
                  toggleWishlist(product);
                  Toast.show({
                    type: isInWishlist ? "info" : "success",
                    text1: isInWishlist
                      ? "Removed from Wishlist"
                      : "Added to Wishlist",
                    text2: product.name,
                  });
                }}
              >
                <Ionicons
                  name={isInWishlist ? "heart" : "heart-outline"}
                  size={28}
                  color={isInWishlist ? "red" : "#333"}
                />
              </TouchableOpacity>
            </View>

            <View className="mt-3">
              <PriceTag
                price={product.price}
                originalPrice={product.originalPrice}
              />
            </View>

            <View className="flex-row items-center mt-3">
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text className="text-[14px] text-gray-600 ml-2">4.5</Text>
              <Text className="text-[14px] text-gray-400 ml-3">1.2k sold</Text>
            </View>

            {/* Quantity */}
            <View className="mt-5 flex-row items-center border border-gray-300 rounded-lg overflow-hidden self-start">
              <TouchableOpacity
                className="bg-gray-100 py-3 px-4"
                onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                <Ionicons name="remove" size={18} color="#333" />
              </TouchableOpacity>
              <Text className="px-5 text-[16px] font-semibold">{quantity}</Text>
              <TouchableOpacity
                className="bg-gray-100 py-3 px-4"
                onPress={() => setQuantity((prev) => prev + 1)}
              >
                <Ionicons name="add" size={18} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: 22 }}>
              <Text className="text-[16px] font-semibold mb-1.5 text-gray-900">
                Product Details
              </Text>
              <Text className="text-[15px] text-gray-600 leading-6">
                {product.description || "No description available."}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ADD TO CART BAR */}
      <View
        className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white items-center px-4 pt-4"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <TouchableOpacity
          className="bg-[#FF5A5F] py-4 mt-4 rounded-full items-center"
          style={{ width: isLargeScreen ? 420 : "100%" }}
          onPress={() => {
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              originalPrice: product.originalPrice,
              image: product.image,
              quantity,
            });

            Toast.show({
              type: "success",
              text1: "Added to Cart",
              text2: `${quantity} x ${product.name} added successfully!`,
            });
          }}
        >
          <Text className="text-white text-[16px] font-bold">
            Add to Cart ({quantity})
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
