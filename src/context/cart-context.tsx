import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Pizza } from "@/data/pizzas";

type CartItem = Pizza & {
  key: string;
  price: number;
  quantity: number;
  selectedSize: string;
  selectedCrust: string;
};

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addItemToCart: (
    item: Pizza,
    price: number,
    selectedSize: string,
    selectedCrust: string
  ) => void;
  updateItemQuantity: (itemKey: string, delta: number) => void;
};

const cartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const addItemToCart = (
    item: Pizza,
    price: number,
    selectedSize: string,
    selectedCrust: string
  ) => {
    const itemKey = `${item.title}-${price}-${selectedSize}-${selectedCrust}`;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((cartItem) => cartItem.key === itemKey);

      if (existingIndex >= 0) {
        return prevItems.map((cartItem, index) =>
          index === existingIndex
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [
        ...prevItems,
        {
          ...item,
          key: itemKey,
          price,
          quantity: 1,
          selectedSize,
          selectedCrust,
        },
      ];
    });
  };

  const updateItemQuantity = (itemKey: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((cartItem) =>
          cartItem.key === itemKey
            ? { ...cartItem, quantity: cartItem.quantity + delta }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const value: CartContextValue = {
    cartItems,
    cartCount,
    cartTotal,
    addItemToCart,
    updateItemQuantity,
  };

  return <cartContext.Provider value={value}>{children}</cartContext.Provider>;
}

export function useCart() {
  const context = useContext(cartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
