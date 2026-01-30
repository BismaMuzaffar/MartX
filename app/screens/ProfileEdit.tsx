import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ScreenHeader from "../../components/ScreenHeader";

export default function ProfileEdit() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Load current user
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem("@current_user");
        if (json) {
          const data = JSON.parse(json);
          setName(data.name || "");
          setEmail(data.email || "");
        }
      } catch (err) {
        console.log("Error loading profile:", err);
      }
    })();
  }, []);

  const handleSave = async () => {
    if (!name || !email) {
      Alert.alert("Error", "Both fields are required.");
      return;
    }

    try {
      const updatedUser = { name, email };
      await AsyncStorage.setItem("@current_user", JSON.stringify(updatedUser));

      const json = await AsyncStorage.getItem("@user");
      if (json) {
        const saved = JSON.parse(json);
        const newUser = { ...saved, name, email };
        await AsyncStorage.setItem("@user", JSON.stringify(newUser));
      }

      await AsyncStorage.setItem("@profile_updated", "true");

      Alert.alert("Success", "Profile updated successfully!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert("Error", "Could not update profile.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScreenHeader title="Edit Profile" />

      <View
        style={{
          padding: 20,
          width: isLargeScreen ? 500 : "100%",
          alignSelf: isLargeScreen ? "center" : "stretch",
        }}
      >
        <Text className="text-[#444] font-[600] text-[14px] mb-1.5">
          Full Name
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            padding: 12,
            marginBottom: 20,
            fontSize: 16,
          }}
          placeholder="Enter your name"
        />

        <Text className="text-[#444] font-[600] text-[14px] mb-1.5">
          Email Address
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            padding: 12,
            marginBottom: 20,
            fontSize: 16,
          }}
          placeholder="Enter your email"
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <View className="items-end">
          <TouchableOpacity
            style={{
              backgroundColor: "#FF5A5F",
              paddingVertical: 8,
              paddingHorizontal: 30,
              borderRadius: 6,
            }}
            onPress={handleSave}
          >
            <Text className="text-white font-[700] text-[15px]">Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
