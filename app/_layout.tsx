import { CartProvider } from "@/context/CartContext";
import { CategoryProvider } from "@/context/CategoryContext";
import { OrdersProvider } from "@/context/OrdersContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { useColorScheme } from "@/hooks/useColorScheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import "../global.css";

// Custom Toast Config (global styles)
const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#FF5A5F",
        borderLeftWidth: 6,
        borderRadius: 10,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{ fontSize: 16, fontWeight: "700", color: "#333" }}
      text2Style={{ fontSize: 14, color: "#666" }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: "red", borderLeftWidth: 6, borderRadius: 10 }}
      text1Style={{ fontSize: 16, fontWeight: "700", color: "#333" }}
      text2Style={{ fontSize: 14, color: "#666" }}
    />
  ),
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <CategoryProvider>
          <CartProvider>
            <OrdersProvider>
              <WishlistProvider>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    animation: "slide_from_right",
                    animationDuration: 200,
                  }}
                >
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen name="+not-found" />
                  <Stack.Screen
                    name="HomeScreen"
                    options={{ animation: "fade", animationDuration: 200 }}
                  />
                  <Stack.Screen
                    name="screens/Categories/SubCategoryScreen"
                    options={{ animation: "slide_from_right" }}
                  />
                </Stack>

                <StatusBar style="auto" />
                <Toast config={toastConfig} />
              </WishlistProvider>
            </OrdersProvider>
          </CartProvider>
        </CategoryProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
