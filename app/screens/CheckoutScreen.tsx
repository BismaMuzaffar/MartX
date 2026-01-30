import ScreenHeader from "@/components/ScreenHeader";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

export default function CheckoutScreen() {
  const Style = {
    cardInput:
      "flex-row items-center p-3 border border-gray-300 rounded-lg bg-[#fafafa] mb-2.5",
    input: "ml-2 flex-1 text-[15px] text-[#333]",
    summaryRow: "flex-row justify-between mb-1.5",
  };
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const { items, subtotal } = useLocalSearchParams();
  const parsedItems = items ? JSON.parse(items as string) : [];
  const baseTotal = Number(subtotal) || 0;

  const { removeFromCart } = useCart();
  const { addOrder } = useOrders();
  const router = useRouter();

  const [selectedPayment, setSelectedPayment] = useState("cod");

  const [nameError, setNameError] = useState("");
  const [streetError, setStreetError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [cardNumberError, setCardNumberError] = useState("");
  const [expiryError, setExpiryError] = useState("");
  const [cvvError, setCvvError] = useState("");

  const [name, setName] = useState("");
  const [street, setStreet] = useState("");
  const [phone, setPhone] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const shippingFee = 200;

  const [promoMessage, setPromoMessage] = useState("");

  const applyPromo = () => {
    if (promo.toLowerCase() === "save10") {
      setDiscount(baseTotal * 0.1);
      setPromoMessage("Promo applied!");
    } else {
      setDiscount(0);
      setPromoMessage("Invalid promo code");
    }
  };

  const finalTotal = baseTotal + shippingFee - discount;

  const validateInputs = () => {
    let isValid = true;

    // Reset errors
    setNameError("");
    setStreetError("");
    setPhoneError("");
    setCardNumberError("");
    setExpiryError("");
    setCvvError("");

    if (!name.trim()) {
      setNameError("Full name is required");
      isValid = false;
    }

    if (!street.trim()) {
      setStreetError("Street address is required");
      isValid = false;
    }

    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      isValid = false;
    } else if (!/^\+92\d{10}$/.test(phone) && !/^\d{11}$/.test(phone)) {
      setPhoneError("Enter a valid phone number");
      isValid = false;
    }

    if (selectedPayment === "card") {
      if (cardNumber.length < 16) {
        setCardNumberError("Card number must be 16 digits");
        isValid = false;
      }
      if (expiry.length < 4) {
        setExpiryError("Expiry must be MM/YY");
        isValid = false;
      }
      if (cvv.length < 3) {
        setCvvError("CVV must be 3 digits");
        isValid = false;
      }
    }

    return isValid;
  };

  //Automatically add a space every 4 digits:
  const handleCardNumberChange = (text: string) => {
    let cleaned = text.replace(/\D/g, "");
    if (cleaned.length > 16) cleaned = cleaned.slice(0, 16);
    const formatted = cleaned.replace(/(\d{4})/g, "$1 ").trim();
    setCardNumber(formatted);
    if (formatted.length === 19) setCardNumberError(""); // clear error
  };

  //Automatically add / after MM:
  const handleExpiryChange = (text: string) => {
    let cleaned = text.replace(/\D/g, "");
    if (cleaned.length > 4) cleaned = cleaned.slice(0, 4);
    if (cleaned.length > 2)
      cleaned = cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    setExpiry(cleaned);
    if (cleaned.length === 5) setExpiryError("");
  };

  //Limit to numbers only and max 3 digits:
  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "").slice(0, 3);
    setCvv(cleaned);
    if (cleaned.length === 3) setCvvError("");
  };

  const handlePlaceOrder = () => {
    if (!validateInputs()) return;

    addOrder(parsedItems, finalTotal);

    parsedItems.forEach((item: any) => removeFromCart(item.id));

    setTimeout(() => {
      router.replace("/screens/SuccessScreen");
    }, 100);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Checkout" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            width: "100%",
            alignSelf: "center",
            maxWidth: isLargeScreen ? 1200 : "100%",
            flexDirection: isLargeScreen ? "row" : "column",
          }}
        >
          <View
            style={{
              flex: isLargeScreen ? 1 : undefined,
              maxHeight: isLargeScreen ? "100%" : 300,
            }}
          >
            <FlatList
              data={parsedItems}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View className="flex-row items-center p-3 border-b border-[#eee]">
                  <Image
                    source={item.image}
                    style={{ width: 70, height: 70, borderRadius: 8 }}
                  />
                  <View className="flex-1 ml-2.5">
                    <Text className="text-[16px] font-semibold">
                      {item.name}
                    </Text>
                    <Text className="text-[#666] mt-1">
                      Qty: {item.quantity}
                    </Text>
                    <Text className="text-[#FF5A5F] font-bold mt-0.5">
                      Rs. {item.price * item.quantity}
                    </Text>
                  </View>
                </View>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>

          {/* Checkout Form */}
          <View
            style={{
              flex: 1,
              borderLeftWidth: isLargeScreen ? 1 : 0,
              borderColor: "#eee",
              maxHeight: isLargeScreen ? "100%" : undefined,
            }}
          >
            <FlatList
              data={[{ key: "form" }]}
              keyExtractor={(item) => item.key}
              renderItem={() => (
                <View className="p-4 pb-24">
                  <View className="mb-5">
                    <Text className="text-[16px] font-bold mb-2.5">
                      Shipping Address
                    </Text>

                    <View className={Style.cardInput}>
                      <Ionicons
                        name="person-outline"
                        size={20}
                        color="#FF5A5F"
                      />
                      <TextInput
                        className={Style.input}
                        value={name}
                        onChangeText={(text) => {
                          setName(text);
                          if (text.trim()) setNameError("");
                        }}
                        placeholder="Full Name"
                      />
                    </View>
                    {nameError && (
                      <Text className="text-[#FF5A5F] text-[13px] mb-2">
                        {nameError}
                      </Text>
                    )}

                    <View className={Style.cardInput}>
                      <Ionicons
                        name="location-outline"
                        size={20}
                        color="#FF5A5F"
                      />
                      <TextInput
                        className={Style.input}
                        value={street}
                        onChangeText={(text) => {
                          setStreet(text);
                          if (text.trim()) setStreetError("");
                        }}
                        placeholder="Street Address"
                      />
                    </View>
                    {streetError && (
                      <Text className="text-[#FF5A5F] text-[13px] mb-2">
                        {streetError}
                      </Text>
                    )}

                    <View className={Style.cardInput}>
                      <Ionicons name="call-outline" size={20} color="#FF5A5F" />
                      <TextInput
                        className={Style.input}
                        value={phone}
                        onChangeText={(text) => {
                          setPhone(text);
                          if (text.trim()) setPhoneError("");
                        }}
                        placeholder="Phone Number"
                        keyboardType="phone-pad"
                      />
                    </View>
                    {phoneError && (
                      <Text className="text-[#FF5A5F] text-[13px] mb-2">
                        {phoneError}
                      </Text>
                    )}
                  </View>

                  <View className="mb-5">
                    <Text className="text-[16px] font-bold mb-2.5">
                      Payment Method
                    </Text>

                    <TouchableOpacity
                      className={`flex-row items-center p-3 border rounded-lg mb-2.5 ${
                        selectedPayment === "cod"
                          ? "border-[#FF5A5F] bg-[#fff5f5]"
                          : " border-gray-300"
                      }`}
                      onPress={() => setSelectedPayment("cod")}
                    >
                      <Ionicons name="cash-outline" size={20} color="#333" />
                      <Text className="ml-2 text-[15px] text-[#333]">
                        Cash on Delivery
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      className={`flex-row items-center p-3 border rounded-lg mb-2.5 ${
                        selectedPayment === "card"
                          ? "border-[#FF5A5F] bg-[#fff5f5]"
                          : " border-gray-300"
                      }`}
                      onPress={() => setSelectedPayment("card")}
                    >
                      <Ionicons name="card-outline" size={20} color="#333" />
                      <Text className="ml-2 text-[15px] text-[#333]">
                        Credit / Debit Card
                      </Text>
                    </TouchableOpacity>

                    {selectedPayment === "card" && (
                      <View className="mt-2.5">
                        <View className={Style.cardInput}>
                          <Ionicons
                            name="card-outline"
                            size={20}
                            color="#FF5A5F"
                          />

                          <TextInput
                            className={Style.input}
                            value={cardNumber}
                            onChangeText={handleCardNumberChange}
                            placeholder="Card Number"
                            keyboardType="number-pad"
                          />
                        </View>
                        {cardNumberError && (
                          <Text className="text-[#FF5A5F] text-[13px] mb-2">
                            {cardNumberError}
                          </Text>
                        )}
                        <View className="flex-row">
                          <View className={`flex-1 ml-1.5 ${Style.cardInput}`}>
                            <Ionicons
                              name="calendar-outline"
                              size={20}
                              color="#FF5A5F"
                            />
                            <TextInput
                              className={Style.input}
                              value={expiry}
                              onChangeText={handleExpiryChange}
                              placeholder="MM/YY"
                              keyboardType="number-pad"
                            />
                          </View>

                          <View className={`flex-1 ml-1.5 ${Style.cardInput}`}>
                            <Ionicons
                              name="lock-closed-outline"
                              size={20}
                              color="#FF5A5F"
                            />

                            <TextInput
                              className={Style.input}
                              value={cvv}
                              onChangeText={handleCvvChange}
                              placeholder="CVV"
                              keyboardType="number-pad"
                              secureTextEntry
                            />
                          </View>
                        </View>
                        {expiryError && (
                          <Text className="text-[#FF5A5F] text-[13px] mb-2">
                            {expiryError}
                          </Text>
                        )}
                        {cvvError && (
                          <Text className="text-[#FF5A5F] text-[13px] mb-2">
                            {cvvError}
                          </Text>
                        )}
                      </View>
                    )}
                  </View>

                  <View className="mb-5">
                    <Text className="text-[16px] font-bold mb-2.5">
                      Promo Code
                    </Text>
                    <View className={Style.cardInput}>
                      <Ionicons
                        name="pricetag-outline"
                        size={20}
                        color="#FF5A5F"
                      />
                      <TextInput
                        className={Style.input}
                        value={promo}
                        onChangeText={(text) => {
                          setPromo(text);
                          setPromoMessage(""); // clear message on typing
                        }}
                        placeholder="Enter promo code"
                      />
                      {promoMessage ? (
                        <Text
                          className={`text-[13px] mt-1 ${
                            discount > 0 ? "text-green-500" : "text-[#FF5A5F]"
                          }`}
                        >
                          {promoMessage}
                        </Text>
                      ) : null}

                      <TouchableOpacity onPress={applyPromo}>
                        <Text className="text-[#FF5A5F] font-semibold">
                          Apply
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="mb-5">
                    <Text className="text-[16px] font-bold mb-2.5">
                      Order Summary
                    </Text>
                    {parsedItems.map((item: any) => (
                      <View key={item.id} className={Style.summaryRow}>
                        <Text className="flex-1">{item.name}</Text>
                        <Text>
                          {item.quantity} x Rs. {item.price}
                        </Text>
                      </View>
                    ))}
                    <View className={Style.summaryRow}>
                      <Text>Subtotal</Text>
                      <Text>Rs. {baseTotal}</Text>
                    </View>
                    <View className={Style.summaryRow}>
                      <Text>Shipping</Text>
                      <Text>Rs. {shippingFee}</Text>
                    </View>
                    {discount > 0 && (
                      <View className={Style.summaryRow}>
                        <Text className="color-[green]">Discount</Text>
                        <Text className="color-[green]">- Rs. {discount}</Text>
                      </View>
                    )}
                    <View className="flex-row justify-between mt-2 border-t border-[#eee] pt-2">
                      <Text className="text-[16px] font-bold text-[#333] mt-2">
                        Total
                      </Text>
                      <Text className="text-[16px] font-bold text-[#FF5A5F] mt-2 ">
                        Rs. {finalTotal}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </KeyboardAvoidingView>

      <View className="bg-white">
        <View className="flex-row justify-between items-center bg-white border-t border-[#eee] p-3">
          <View className="items-end ml-2">
            <Text className="text-[14px] text-[#666]">Total:</Text>
            <Text className="text-[18px] font-bold text-[#FF5A5F]">
              Rs. {finalTotal}
            </Text>
          </View>

          <TouchableOpacity
            className="flex-row items-center bg-[#FF5A5F] py-4 px-6 rounded-full"
            onPress={handlePlaceOrder}
          >
            <Ionicons name="checkmark-circle" size={18} color="#fff" />
            <Text className="text-white font-semibold text-[14px] ml-1.5">
              Place Order
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
