/* eslint-disable react/no-unescaped-entities */
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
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

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    (async () => {
      const logged = await AsyncStorage.getItem("@is_logged_in");
      if (logged === "true") {
        router.replace("/HomeScreen" as any);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validate = () => {
    let valid = true;
    setEmailError("");
    setPasswordError("");
    setAuthError("");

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
    }

    return valid;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const json = await AsyncStorage.getItem("@user");
      if (!json) {
        setAuthError("No account found. Please sign up first.");
        setLoading(false);
        return;
      }

      const saved = JSON.parse(json);

      if (
        saved.email.toLowerCase() === email.toLowerCase() &&
        saved.password === password
      ) {
        await AsyncStorage.setItem("@is_logged_in", "true");
        await AsyncStorage.setItem(
          "@current_user",
          JSON.stringify({ name: saved.name, email: saved.email }),
        );
        router.replace("/HomeScreen" as any);
      } else {
        setAuthError("Email or password is incorrect");
      }
    } catch {
      setAuthError("Something went wrong. Try again.");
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
          <Ionicons name="cart-outline" size={60} color="#FF5A5F" />

          <Text className="text-2xl font-bold mt-4">Welcome Back</Text>
          <Text className="text-sm text-gray-500 mb-6">
            Login to continue shopping
          </Text>

          {/* EMAIL */}
          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto">
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setEmailError("");
                setAuthError("");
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

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto">
            <View
              className="flex-row items-center border rounded-lg px-3 mt-4"
              style={[
                { borderColor: "#D1D5DB" },
                (passwordError || authError) && { borderColor: "#FF5A5F" },
              ]}
            >
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setPasswordError("");
                  setAuthError("");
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

            {authError ? (
              <Text className="text-[#FF5A5F] text-xs mt-1">{authError}</Text>
            ) : null}
          </View>

          <View className="w-full md:w-1/2 lg:w-1/3 mx-auto mt-5 mb-3">
            <TouchableOpacity
              className={`w-full bg-[#FF5A5F] rounded-lg p-4 items-center ${
                loading ? "opacity-50" : ""
              }`}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-base font-semibold">
                  Login
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="mt-5"
            onPress={() => router.push("/screens/Auth/SignUpScreen" as any)}
          >
            <Text className="text-sm text-gray-800">
              Don't have an account?{" "}
              <Text className="text-[#FF5A5F] font-semibold">Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
