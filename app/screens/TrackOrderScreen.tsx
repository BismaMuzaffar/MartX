import ScreenHeader from "@/components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const steps = [
  { id: 1, label: "Order Placed", icon: "cart-outline" },
  { id: 2, label: "Shipped", icon: "cube-outline" },
  { id: 3, label: "Out for Delivery", icon: "bicycle-outline" },
  { id: 4, label: "Delivered", icon: "checkmark-circle-outline" },
];

export default function TrackOrderScreen() {
  const { orderId } = useLocalSearchParams();
  const CURRENT_STEP = 2;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title={`Track Order #${orderId}`} />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {steps.map((step, index) => {
          const isCompleted = step.id < CURRENT_STEP;
          const isActive = step.id === CURRENT_STEP;

          return (
            <View key={step.id} className="flex-row mb-7">
              <View className="items-center mr-3">
                <Ionicons
                  name={step.icon as any}
                  size={26}
                  color={isCompleted || isActive ? "#FF5A5F" : "#ccc"}
                  className="mb-1"
                />
                {index < steps.length - 1 && (
                  <View
                    className="w-[2px] h-10 mt-1"
                    style={{
                      backgroundColor: isCompleted ? "#FF5A5F" : "#ccc",
                    }}
                  />
                )}
              </View>

              <View className="justify-center">
                <Text
                  className={`text-[16px] font-medium ${
                    isCompleted || isActive
                      ? "text-[#FF5A5F] font-bold"
                      : "text-gray-400"
                  }`}
                >
                  {step.label}
                </Text>
                {isActive && (
                  <Text className="text-[12px] text-[#FF5A5F] mt-1">
                    In Progress...
                  </Text>
                )}
                {isCompleted && (
                  <Text className="text-[12px] text-green-500 mt-1">
                    Completed
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
