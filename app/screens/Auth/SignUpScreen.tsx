import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUpScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validate = () => {
    let valid = true;
    setNameError("");
    setEmailError("");
    setPasswordError("");

    if (!name.trim()) {
      setNameError("Full name is required");
      valid = false;
    }

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!email.includes("@")) {
      setEmailError("Enter a valid email");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    return valid;
  };

  const handleSignUp = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const user = { name, email: email.toLowerCase(), password };

      await AsyncStorage.setItem("@user", JSON.stringify(user));
      await AsyncStorage.setItem("@is_logged_in", "true");
      await AsyncStorage.setItem(
        "@current_user",
        JSON.stringify({ name, email: email.toLowerCase() }),
      );

      router.replace("/HomeScreen" as any);
    } catch {
      setEmailError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        style={{ flex: 1 }}
      >
        <View className="flex-1 justify-center items-center px-5">
          <Ionicons name="person-add-outline" size={60} color="#FF5A5F" />

          <Text className="text-2xl font-bold mt-4">Create Account</Text>
          <Text className="text-sm text-gray-500 mb-6">
            Sign up to get started
          </Text>

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto">
            <TextInput
              placeholder="Full Name"
              value={name}
              onChangeText={(text) => {
                setName(text);
                setNameError("");
              }}
              className={`w-full mb-1 border rounded-lg p-3 text-base ${
                nameError ? "border-[#FF5A5F]" : "border-gray-300"
              }`}
            />
            {nameError ? (
              <Text className="text-[#FF5A5F] text-xs mb-2">{nameError}</Text>
            ) : null}
          </View>

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto mt-4">
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setEmailError("");
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              className={`w-full mb-1 border rounded-lg p-3 text-base ${
                emailError ? "border-[#FF5A5F]" : "border-gray-300"
              }`}
            />
            {emailError ? (
              <Text className="text-[#FF5A5F] text-xs mb-2">{emailError}</Text>
            ) : null}
          </View>

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto mt-4">
            <View
              className={`flex-row items-center border rounded-lg px-3 ${
                passwordError ? "border-[#FF5A5F]" : "border-gray-300"
              }`}
            >
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setPasswordError("");
                }}
                secureTextEntry={secure}
                className="flex-1 p-3 text-base"
              />
              <TouchableOpacity onPress={() => setSecure((s) => !s)}>
                <Ionicons
                  name={secure ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#888"
                />
              </TouchableOpacity>
            </View>

            {passwordError ? (
              <Text className="text-[#FF5A5F] text-xs mt-1">
                {passwordError}
              </Text>
            ) : null}
          </View>

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto mt-5 mb-3">
            <TouchableOpacity
              className={`w-full bg-[#FF5A5F] rounded-lg p-4 items-center ${
                loading ? "opacity-50" : ""
              }`}
              onPress={handleSignUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-base font-semibold">
                  Sign Up
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="mt-5"
            onPress={() => router.push("/screens/Auth/LoginScreen")}
          >
            <Text className="text-sm text-gray-800">
              Already have an account?{" "}
              <Text className="text-[#FF5A5F] font-semibold">Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
