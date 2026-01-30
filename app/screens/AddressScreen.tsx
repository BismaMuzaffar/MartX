import ScreenHeader from "@/components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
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

export default function AddressScreen() {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const numColumns = isWeb && width >= 768 ? 2 : 1;

  const router = useRouter();
  const params = useLocalSearchParams();
  const [addresses, setAddresses] = useState<any[]>([]);

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        const saved = await AsyncStorage.getItem("addresses");
        const parsed = saved ? JSON.parse(saved) : [];

        if (params?.newAddress) {
          const newAddr = JSON.parse(params.newAddress as string);
          parsed.push(newAddr);
          await AsyncStorage.setItem("addresses", JSON.stringify(parsed));
        }

        setAddresses(parsed);
      } catch (error) {
        console.log("Error loading addresses:", error);
      }
    };

    loadAddresses();
  }, [params?.newAddress]);

  const handleDelete = async (index: number) => {
    const isWeb = Platform.OS === "web";

    if (isWeb) {
      const confirmed = window.confirm(
        "Are you sure you want to delete this address?",
      );
      if (!confirmed) return;
    } else {
      const confirmed = await new Promise<boolean>((resolve) => {
        Alert.alert(
          "Delete Address",
          "Are you sure you want to delete this address?",
          [
            { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
            {
              text: "Delete",
              style: "destructive",
              onPress: () => resolve(true),
            },
          ],
        );
      });

      if (!confirmed) return;
    }

    // Delete address
    const updated = [...addresses];
    updated.splice(index, 1);
    setAddresses(updated);
    await AsyncStorage.setItem("addresses", JSON.stringify(updated));
  };

  // Edit address
  const handleEdit = (item: any, index: number) => {
    router.push({
      pathname: "../screens/AddAddressScreen",
      params: { editAddress: JSON.stringify({ ...item, index }) },
    });
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => (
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
      {/* Default Badge */}
      {item.isDefault && (
        <View
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            backgroundColor: "#FF5A5F",
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "white", fontSize: 12, fontWeight: "600" }}>
            DEFAULT
          </Text>
        </View>
      )}

      <Text className="font-semibold text-black text-[16px] mb-1">
        {item.name}
      </Text>
      <Text className="text-gray-600">{item.phone}</Text>
      <Text className="text-gray-600">
        {item.house}, {item.landmark}
      </Text>
      <Text className="text-gray-600">{item.city}</Text>
      <Text className="text-gray-600">{item.address}</Text>

      <View className="flex-row justify-end mt-3 space-x-3">
        <TouchableOpacity
          className=" px-3 py-1 flex-row items-center"
          onPress={() => handleEdit(item, index)}
        >
          <Ionicons name="create-outline" size={16} color="green" />
          <Text className="ml-1 text-black font-medium">Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="px-3 py-1 flex-row items-center"
          onPress={() => handleDelete(index)}
        >
          <Ionicons name="trash-outline" size={16} color="red" />
          <Text className="ml-1 text-black font-medium">Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Addresses" />

      {addresses.length === 0 ? (
        <View className="flex-1 justify-center items-center px-6">
          <Ionicons name="location-outline" size={64} color="#ccc" />
          <Text className="text-[18px] font-bold mt-4">No addresses yet</Text>
          <Text className="text-gray-500 text-center mt-1">
            Add an address to get started.
          </Text>
          <TouchableOpacity
            className="mt-5 px-6 py-3 bg-[#FF5A5F] rounded-xl"
            onPress={() => router.push("../screens/AddAddressScreen")}
          >
            <Text className="text-white font-semibold text-[16px]">
              Add Address
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={addresses}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            numColumns={numColumns}
            columnWrapperStyle={
              numColumns > 1
                ? { justifyContent: "space-between", paddingHorizontal: 12 }
                : undefined
            }
            contentContainerStyle={{ padding: 12, paddingBottom: 100 }}
          />

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto px-4 mb-4">
            <TouchableOpacity
              onPress={() => router.push("../screens/AddAddressScreen")}
              className="bg-[#FF5A5F] py-4 rounded-xl flex-row justify-center items-center shadow-md"
            >
              <Ionicons name="add-outline" size={20} color="white" />
              <Text className="text-white font-semibold text-[16px] ml-2">
                Add Address
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
