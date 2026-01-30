import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

/**
 * If user already logged in (flag in AsyncStorage),
 * redirect to HomeScreen; otherwise go to LoginScreen.
 */
export default function Index() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const logged = await AsyncStorage.getItem("@is_logged_in");
        if (logged === "true") {
          // replace with home
          router.replace("/HomeScreen" as any);
        } else {
          router.replace("/screens/Auth/LoginScreen" as any);
        }
      } catch {
        // fallback
        router.replace("/screens/Auth/LoginScreen" as any);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator />
      </View>
    );
  }
  return null;
}
