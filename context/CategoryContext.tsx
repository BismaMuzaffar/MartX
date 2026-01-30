import React, { createContext, ReactNode, useContext, useState } from "react";

type CategoryContextType = {
  selected: string;
  setSelected: (cat: string) => void;
};

// Create Context
const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined,
);
//Provider
export function CategoryProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState("All"); // default "All"

  return (
    <CategoryContext.Provider value={{ selected, setSelected }}>
      {children}
    </CategoryContext.Provider>
  );
}
// Custom hook for easy access
export function useCategory() {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error("useCategory must be used inside CategoryProvider");
  }
  return context;
}
