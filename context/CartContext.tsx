"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { type CartItem } from "@/lib/cart";

interface AddProductInput {
  id: string;
  name: string;
  price: number;
  meta?: string;
}

interface CartContextValue {
  items: CartItem[];
  addBurger: (product: AddProductInput) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function newCartId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addBurger = useCallback((product: AddProductInput) => {
    setItems((prev) => [
      ...prev,
      {
        cartId: newCartId(),
        type: "burger",
        productId: product.id,
        name: product.name,
        basePrice: product.price,
        quantity: 1,
        extras: [],
        meta: product.meta,
      },
    ]);
  }, []);

  const value = useMemo(
    () => ({
      items,
      addBurger,
    }),
    [items, addBurger]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
