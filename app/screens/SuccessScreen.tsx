import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Animated, Platform, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SuccessScreen() {
  const router = useRouter();
  const [scaleAnim] = useState(new Animated.Value(0));

  // Animate check icon on mount
  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 100,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <SafeAreaView className="flex-1 bg-white justify-center items-center px-5">
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <View className="w-24 h-24 rounded-full bg-green-500 justify-center items-center mb-5 shadow-lg">
          <Ionicons name="checkmark" size={60} color="#fff" />
        </View>
      </Animated.View>

      <Text className="text-center text-[22px] font-bold text-gray-800 mb-1.5">
        Order Placed Successfully
      </Text>
      <Text className="text-center text-sm text-gray-500 mb-5">
        Thank you for shopping with us! Your order has been confirmed.
      </Text>

      <View className="bg-gray-100 border border-gray-200 rounded-lg p-3 items-center mb-7">
        <Text className="text-xs text-gray-400">Order Number</Text>
        <Text className="text-base font-bold text-[#FF5A5F]">
          {orderNumber}
        </Text>
      </View>

      <View
        className="flex-row w-full space-x-2"
        style={{
          flexDirection: Platform.OS === "web" ? "row" : "row",
          width: "100%",
          maxWidth: 400,
          alignSelf: "center",
        }}
      >
        <TouchableOpacity
          className="flex-1 bg-[#FF5A5F] py-4 rounded-full items-center"
          style={{
            minWidth: 120,
            marginRight: Platform.OS === "web" ? 8 : 8,
          }}
          onPress={() => router.replace("/screens/OrdersScreen")}
        >
          <Text className="text-white font-semibold text-center">
            Track My Order
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 bg-gray-200 py-4 rounded-full items-center"
          style={{
            minWidth: 120,
          }}
          onPress={() => router.replace("/")}
        >
          <Text className="text-gray-800 font-semibold text-center">
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
