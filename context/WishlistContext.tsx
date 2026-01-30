import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

type WishlistItem = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: any;
};

type WishlistContextType = {
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  toggleWishlist: (item: WishlistItem) => void;
};

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      const json = await AsyncStorage.getItem("@wishlist");
      if (json) {
        setWishlist(JSON.parse(json));
      }
    } catch (err) {
      console.log("Error loading wishlist:", err);
    }
  };

  const saveWishlist = async (newList: WishlistItem[]) => {
    setWishlist(newList);
    await AsyncStorage.setItem("@wishlist", JSON.stringify(newList));
  };

  const addToWishlist = (item: WishlistItem) => {
    if (wishlist.find((p) => p.id === item.id)) return;
    const newList = [...wishlist, item];
    saveWishlist(newList);
  };

  const removeFromWishlist = (id: string) => {
    const newList = wishlist.filter((p) => p.id !== id);
    saveWishlist(newList);
  };

  const isInWishlist = (id: string) => {
    return wishlist.some((p) => p.id === id);
  };

  // new toggle function
  const toggleWishlist = (item: WishlistItem) => {
    if (isInWishlist(item.id)) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be inside WishlistProvider");
  return context;
};
