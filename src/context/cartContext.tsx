"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { getUserCart } from "../CartAction/getUserCart.action";
type CartProduct = {
  count: number;
};

type GetUserCartResponse = {
  status: "success" | "error";
  data: {
    products: CartProduct[];
  };
};

type CartContextType = {
  NumperOfItems: number;
  setNumperOfItems: React.Dispatch<React.SetStateAction<number>>;
  getLoggedUserCart: () => Promise<void>;
};

export const CartContext = createContext<CartContextType | null>(null);

type CartProviderProps = {
  children: ReactNode;
};

export function CartContextProvider({ children }: CartProviderProps) {
  const [NumperOfItems, setNumperOfItems] = useState<number>(0);

  async function getLoggedUserCart() {

    const res = (await getUserCart()) as GetUserCartResponse;

    if (res.status === "success") {
      let sum = 0;
      res.data.products.forEach((product) => {
        sum += product.count;
      });
      setNumperOfItems(sum);
    } else {
      console.log(res);
    }

  }

  return (
    <CartContext.Provider
      value={{ NumperOfItems, setNumperOfItems, getLoggedUserCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartContextProvider");
  }

  return context;
}