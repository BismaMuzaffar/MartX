import ScreenHeader from "@/components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type PaymentMethod = {
  id: string;
  type: string;
  icon: string;
};

export default function PaymentScreen() {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const numColumns = isWeb && width >= 768 ? 2 : 1;

  const [methods, setMethods] = useState<PaymentMethod[]>([]);

  // Load saved methods from AsyncStorage on mount
  useEffect(() => {
    const loadMethods = async () => {
      try {
        const saved = await AsyncStorage.getItem("paymentMethods");
        if (saved) setMethods(JSON.parse(saved));
        else
          setMethods([
            { id: "1", type: "Visa .... 1234", icon: "card-outline" },
            { id: "2", type: "MasterCard .... 5678", icon: "card-outline" },
          ]);
      } catch (error) {
        console.log("Error loading payment methods:", error);
      }
    };
    loadMethods();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("paymentMethods", JSON.stringify(methods));
  }, [methods]);

  const handleDelete = (id: string) => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to delete this payment method?",
      );
      if (confirmed) {
        setMethods((prev) => prev.filter((method) => method.id !== id));
      }
    } else {
      Alert.alert(
        "Delete Payment Method",
        "Are you sure you want to delete this payment method?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              setMethods((prev) => prev.filter((method) => method.id !== id));
            },
          },
        ],
      );
    }
  };

  const renderItem = ({ item }: any) => (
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
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name={item.icon as any} size={20} color="#FF5A5F" />
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#1F2937",
              marginLeft: 8,
            }}
          >
            {item.type}
          </Text>
        </View>

        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center" }}
          onPress={() => handleDelete(item.id)}
        >
          <Ionicons name="trash-outline" size={16} color="#FF5A5F" />
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#000",
              marginLeft: 4,
            }}
          >
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Add a new method
  const handleAdd = () => {
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: "New Card .... 9999",
      icon: "card-outline",
    };
    setMethods((prev) => [...prev, newMethod]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Payment Methods" />

      {methods.length === 0 ? (
        <View className="flex-1 justify-center items-center mt-12 px-5">
          <Text className="text-gray-500 text-base text-center">
            No payment methods added yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={methods}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={numColumns}
          columnWrapperStyle={
            numColumns > 1
              ? { justifyContent: "space-between", paddingHorizontal: 12 }
              : undefined
          }
          contentContainerStyle={{ paddingBottom: 120, paddingTop: 8 }}
        />
      )}

      <View className="w-full md:w-1/2 lg:w-1/3 mx-auto px-4 mb-4">
        <TouchableOpacity
          className="bg-[#FF5A5F] py-4 rounded-xl flex-row justify-center items-center shadow-md"
          onPress={handleAdd}
        >
          <Ionicons name="add-outline" size={20} color="white" />
          <Text className="text-white font-semibold text-[16px] ml-2">
            Add Payment Method{" "}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
