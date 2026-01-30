import ScreenHeader from "@/components/ScreenHeader";
import { useOrders } from "@/context/OrdersContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrdersScreen() {
  const { orders } = useOrders();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const numColumns = isWeb && width >= 768 ? 2 : 1;
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="My Orders" />

      {orders.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="receipt-outline" size={56} color="#FF5A5F" />
          <Text className="text-[18px] font-bold mt-4">No orders yet</Text>
          <Text className="text-gray-500 text-center mt-1">
            Once you place an order, it will appear here.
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
          data={orders}
          keyExtractor={(order) => order.id}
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
              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-500 text-[13px]">
                  {new Date(item.date).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
                <Text
                  style={[
                    {
                      fontSize: 13,
                      fontWeight: "700",
                      paddingVertical: 3,
                      paddingHorizontal: 8,
                      borderRadius: 12,
                      overflow: "hidden",
                    },
                    item.status === "Delivered"
                      ? { backgroundColor: "#d4edda", color: "#155724" }
                      : item.status === "Shipped"
                        ? { backgroundColor: "#cce5ff", color: "#004085" }
                        : { backgroundColor: "#fff3cd", color: "#856404" },
                  ]}
                >
                  {item.status || "Pending"}
                </Text>
              </View>

              {/* Ordered Items */}
              {item.items.map((p) => (
                <View className="flex-row items-center mb-2" key={p.id}>
                  <Image
                    source={p.image}
                    style={{ width: 80, height: 80, borderRadius: 8 }}
                  />
                  <View className="flex-1 ml-3">
                    <Text className="text-[16px] font-semibold">{p.name}</Text>
                    <Text className="text-[14px] text-[#666]">
                      Qty: {p.quantity}
                    </Text>
                  </View>
                  <Text className="text-[16px] font-bold text-[#FF5A5F]">
                    Rs. {p.price * p.quantity}
                  </Text>
                </View>
              ))}

              <View className="flex-row justify-between items-center mt-2">
                <Text className="text-[16px] font-bold text-gray-800">
                  Total: Rs. {item.total}
                </Text>
                <TouchableOpacity
                  className="flex-row items-center bg-[#FF5A5F] px-3 py-3 rounded-full"
                  onPress={() =>
                    router.push(`/screens/TrackOrderScreen?orderId=${item.id}`)
                  }
                >
                  <Ionicons name="location-outline" size={16} color="#fff" />
                  <Text className="text-white text-[13px] font-semibold ml-1">
                    Track Order
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
