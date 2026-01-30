import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomBar from "../components/BottomBar";
import PriceTag from "../components/PriceTag";
import { productData } from "../constants/productData";

export default function CartScreen() {
  const { cart, removeFromCart } = useCart();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const router = useRouter();

  const toggleSelect = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map((item) => item.id));
    }
  };

  const isAllSelected = cart.length > 0 && selectedItems.length === cart.length;

  const subtotal = cart
    .filter((item) => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleDeleteSelected = () => {
    if (selectedItems.length === 0) {
      Alert.alert("No Selection", "Please select items to delete.");
      return;
    }

    Alert.alert(
      "Delete Items",
      `Are you sure you want to delete ${selectedItems.length} selected item(s)?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, Delete",
          style: "destructive",
          onPress: () => {
            selectedItems.forEach((id) => removeFromCart(id));
            setSelectedItems([]);
          },
        },
      ],
    );
  };

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      className="bg-[#ff4444] justify-center items-center w-[70px] h-full rounded-lg"
      onPress={() => removeFromCart(id)}
    >
      <Ionicons name="trash-outline" size={24} color="#fff" />
    </TouchableOpacity>
  );

  // Helper to get rating & sold from productData
  const getProductDetails = (id: string) => {
    let product: any = null;
    Object.values(productData).forEach((category: any) => {
      Object.values(category).forEach((sub: any) => {
        const products = Array.isArray(sub) ? sub : Object.values(sub).flat();
        const found = products.find((p: any) => p.id === id);
        if (found) product = found;
      });
    });
    return {
      rating: product?.rating || "4.5",
      sold: product?.sold || "1.2k",
    };
  };

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView
        edges={["top"]}
        className="bg-white border-b border-[#eee] "
      >
        <View className="flex-row justify-between items-center px-4 py-[14px]">
          <Text className="text-[#333] text-[19px] font-[700px]">My Cart</Text>
          {cart.length > 0 && (
            <TouchableOpacity onPress={handleDeleteSelected}>
              <Ionicons name="trash-outline" size={24} color="#333" />
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>

      {/* Cart Content */}
      <View className="flex-1 p-4">
        {cart.length === 0 ? (
          <View className="flex-1 items-center justify-center px-6">
            <Ionicons name="cart-outline" size={56} color="#FF5A5F" />
            <Text className="text-[18px] font-bold mt-4">
              Your Cart is Empty
            </Text>
            <Text className="text-gray-500 text-center mt-1">
              Start exploring products to fill your cart.
            </Text>
            <TouchableOpacity
              className="mt-5 px-6 py-3 bg-[#FF5A5F] rounded-xl"
              onPress={() => router.replace("/HomeScreen")}
            >
              <Text className="text-white font-semibold text-[16px]">
                Start Shopping
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const isSelected = selectedItems.includes(item.id);
              const details = getProductDetails(item.id);
              return (
                <Swipeable
                  renderRightActions={() => renderRightActions(item.id)}
                >
                  <View className="flex-row items-center py-[14px] border-b border-[#eee] bg-white">
                    <TouchableOpacity
                      className="mr-2.5"
                      onPress={() => toggleSelect(item.id)}
                    >
                      <Ionicons
                        name={isSelected ? "checkbox" : "square-outline"}
                        size={22}
                        color={isSelected ? "#FF5A5F" : "#ccc"}
                      />
                    </TouchableOpacity>

                    <Image
                      source={item.image}
                      style={{ width: 90, height: 90, borderRadius: 10 }}
                    />
                    <View className="flex-1 ml-3">
                      <Text className="text-[#333] text-[16px] font-[600px] mb-1">
                        {item.name}
                      </Text>
                      <PriceTag
                        price={item.price}
                        originalPrice={item.originalPrice}
                      />

                      <View className="flex-row items-center mt-1">
                        <Ionicons name="star" size={16} color="#FFD700" />
                        <Text className="text-[#555] text-[14px] ml-1.5">
                          {details.rating}
                        </Text>
                        <Text className="text-[#888] text-[14px] ml-3">
                          {details.sold} sold
                        </Text>
                      </View>
                      <Text className="text-[#555] text-[14px] mt-1.5">
                        Qty: {item.quantity}
                      </Text>
                    </View>
                  </View>
                </Swipeable>
              );
            }}
          />
        )}
      </View>

      {/* Bottom Checkout Bar */}
      {cart.length > 0 && (
        <View className="flex-row justify-between items-center p-[16px] border-t border-[#eee] bg-white">
          <TouchableOpacity
            className="flex-row items-center"
            onPress={toggleSelectAll}
          >
            <Ionicons
              name={isAllSelected ? "checkbox" : "square-outline"}
              size={22}
              color={isAllSelected ? "#FF5A5F" : "#ccc"}
            />
            <Text className="text-[#333] text-[14px] font-[500px] ml-1.5">
              All
            </Text>
          </TouchableOpacity>

          <View className="flex-row items-center gap-3">
            <Text className="text-[#333] text-[16px] font-[500px]">
              Subtotal:
              <Text className="text-[#FF5A5F] text-[16px] font-bold">
                {" "}
                Rs. {subtotal}
              </Text>
            </Text>
            <TouchableOpacity
              className={`py-3 px-5 rounded-lg ${selectedItems.length > 0 ? "bg-[#FF5A5F]" : "bg-[#ccc]"}`}
              disabled={selectedItems.length === 0}
              onPress={() =>
                router.replace({
                  pathname: "/screens/CheckoutScreen",
                  params: {
                    items: JSON.stringify(
                      cart.filter((item) => selectedItems.includes(item.id)),
                    ),
                    subtotal: subtotal.toString(),
                  },
                })
              }
            >
              <Text className="text-white text-[16px] font-bold">Checkout</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <BottomBar />
    </View>
  );
}
