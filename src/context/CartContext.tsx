import {  useState } from "react";
import { CartContext } from "./cart.context";
import type { CartItem } from "../lib/constants";
import { shoes } from "../lib/constants";
import type { Shoe } from "../lib/constants";


export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [displayShoes, setDisplayShoes] = useState(shoes);
  const [favoriteItems, setFavoriteItems] = useState<Shoe[]>([]);

  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, isCartOpen, setIsCartOpen, displayShoes, setDisplayShoes,favoriteItems,setFavoriteItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

