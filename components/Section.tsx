import React from "react";
import { Text, View } from "react-native";

type SectionProps = {
  title?: string;
  children: React.ReactNode;
};

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <View className="mb-2.5">
      {title ? (
        <Text className="text-[18px] font-bold mb-2">{title}</Text>
      ) : null}
      <View className="gap-2.5">{children}</View>
    </View>
  );
};
export default Section;
