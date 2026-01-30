import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  image: any;
  quantity: number;
};

export type OrderStatus = "Pending" | "Shipped" | "Delivered";

export type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: OrderStatus;
};

type OrdersContextType = {
  orders: Order[];
  addOrder: (items: OrderItem[], total: number) => void;
};

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const STORAGE_KEY = "@orders_data";

  // Load orders
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setOrders(JSON.parse(stored));
      } catch (err) {
        console.error("Error loading orders:", err);
      }
    };
    loadOrders();
  }, []);

  // Save orders
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(orders)).catch((err) =>
      console.error("Error saving orders:", err),
    );
  }, [orders]);

  const addOrder = (items: OrderItem[], total: number) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      items,
      total,
      date: new Date().toISOString(),
      status: "Pending", //  Default status
    };
    setOrders((prev) => [newOrder, ...prev]); // newest first
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used inside OrdersProvider");
  return ctx;
}
