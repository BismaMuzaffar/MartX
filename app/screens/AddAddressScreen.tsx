import ScreenHeader from "@/components/ScreenHeader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AddressForm = {
  name: string;
  phone: string;
  city: string;
  landmark: string;
  house: string;
  address: string;
  isDefault: boolean;
};

type FormKey = Exclude<keyof AddressForm, "isDefault">;
type KeyboardType =
  | "default"
  | "number-pad"
  | "decimal-pad"
  | "numeric"
  | "email-address"
  | "phone-pad"
  | "url"
  | "visible-password";

export default function AddAddressScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [form, setForm] = useState<AddressForm>({
    name: "",
    phone: "",
    city: "",
    landmark: "",
    house: "",
    address: "",
    isDefault: false,
  });

  const [errors, setErrors] = useState<Partial<Record<FormKey, string>>>({});
  const [loading, setLoading] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Pre-fill form if editing
  useEffect(() => {
    if (params?.editAddress) {
      const editData = JSON.parse(params.editAddress as string);
      setForm({
        name: editData.name,
        phone: editData.phone,
        city: editData.city,
        landmark: editData.landmark,
        house: editData.house,
        address: editData.address,
        isDefault: editData.isDefault || false,
      });
      if (editData.index !== undefined) setEditIndex(editData.index);
    }
  }, [params?.editAddress]);

  // Handle input change
  const handleChange = (name: keyof AddressForm, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name !== "isDefault") setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validate form fields
  const validate = (): boolean => {
    let valid = true;
    const tempErrors: Partial<Record<FormKey, string>> = {};

    if (!form.name.trim()) {
      tempErrors.name = "Name is required.";
      valid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(form.name)) {
      tempErrors.name = "Name can only contain letters.";
      valid = false;
    }

    if (!form.phone.trim()) {
      tempErrors.phone = "Phone is required.";
      valid = false;
    } else if (!/^\+?\d{10,15}$/.test(form.phone)) {
      tempErrors.phone = "Enter a valid phone number.";
      valid = false;
    }

    if (!form.house.trim()) {
      tempErrors.house = "House is required.";
      valid = false;
    }

    if (!form.landmark.trim()) {
      tempErrors.landmark = "Landmark is required.";
      valid = false;
    }

    if (!form.city.trim()) {
      tempErrors.city = "City is required.";
      valid = false;
    }

    if (!form.address.trim()) {
      tempErrors.address = "Full address is required.";
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  // Save address
  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const saved = await AsyncStorage.getItem("addresses");
      let addresses: AddressForm[] = saved ? JSON.parse(saved) : [];

      if (form.isDefault) {
        addresses = addresses.map((addr) => ({ ...addr, isDefault: false }));
      }

      if (editIndex !== null) {
        addresses[editIndex] = form;
      } else {
        addresses.push(form);
      }

      await AsyncStorage.setItem("addresses", JSON.stringify(addresses));

      alert(editIndex !== null ? "Address updated!" : "Address saved!");
      router.push("/screens/AddressScreen");
    } catch (error) {
      console.log("Error saving address:", error);
      alert("Failed to save address.");
    } finally {
      setLoading(false);
    }
  };

  const fields: {
    label: string;
    key: FormKey;
    placeholder: string;
    keyboardType?: KeyboardType;
    multiline?: boolean;
    height?: number;
  }[] = [
    { label: "Name", key: "name", placeholder: "Enter your name" },
    {
      label: "Phone",
      key: "phone",
      placeholder: "Enter your phone number",
      keyboardType: "phone-pad",
    },
    { label: "House", key: "house", placeholder: "House name" },
    { label: "Landmark", key: "landmark", placeholder: "Nearby landmark" },
    { label: "City", key: "city", placeholder: "Enter your city" },
    {
      label: "Full Address",
      key: "address",
      placeholder: "Enter full address",
      multiline: true,
      height: 100,
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader
        title={editIndex !== null ? "Edit Address" : "Add New Address"}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          className="p-4"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {fields.map((field) => (
            <View
              key={field.key}
              className="w-full md:w-1/2 lg:w-1/3 mx-auto mb-4"
            >
              <Text className="text-black font-semibold text-[16px] mt-2">
                {field.label}
              </Text>
              <TextInput
                className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 mt-2 text-[16px]"
                placeholder={field.placeholder}
                value={form[field.key]}
                onChangeText={(val) => handleChange(field.key, val)}
                keyboardType={field.keyboardType}
                multiline={field.multiline || false}
                style={{ height: field.height || 50 }}
              />
              {errors[field.key] && (
                <Text className="text-[#FF5A5F] text-sm mt-1">
                  {errors[field.key]}
                </Text>
              )}
            </View>
          ))}

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto mb-4 flex-row justify-between items-center mt-4 px-2 py-3">
            <Text className="text-black font-medium text-[16px]">
              Set as Default Address
            </Text>
            <Switch
              value={form.isDefault}
              onValueChange={(val) => handleChange("isDefault", val)}
              trackColor={{ false: "#ccc", true: "#FF5A5F" }}
              thumbColor="#fff"
            />
          </View>
        </ScrollView>

        <View className="w-full md:w-1/2 lg:w-1/3 mx-auto px-4 mb-4">
          <TouchableOpacity
            className={`py-4 rounded-xl  flex-row justify-center items-center shadow-md ${loading ? "bg-gray-400" : "bg-[#FF5A5F]"}`}
            disabled={loading}
            onPress={handleSubmit}
          >
            {loading && <ActivityIndicator color="white" className="mr-2" />}
            <Text className="text-center text-white font-semibold text-[16px]">
              {editIndex !== null ? "Update Address" : "Save Address"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
