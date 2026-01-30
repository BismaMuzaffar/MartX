import React from "react";
import { Text, View } from "react-native";

type PriceTagProps = {
  price: number;
  originalPrice?: number;
};

export default function PriceTag({ price, originalPrice }: PriceTagProps) {
  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  return (
    <View className="flex-row items-center mt-1.5">
      <Text className="text-[18px] text-[#FF5A5F] font-bold mr-2">
        Rs. {price}
      </Text>
      {originalPrice && (
        <Text className="text-[13px] text-gray-500 line-through mr-1.5">
          Rs. {originalPrice}
        </Text>
      )}
      {discount && (
        <Text className="text-[13px] text-black font-normal">-{discount}%</Text>
      )}
    </View>
  );
}
