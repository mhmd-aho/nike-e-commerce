import { createContext } from "react";
import type { CartItem } from "../lib/constants";
import type { Shoe} from "../lib/constants";
interface CartContextType {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  isCartOpen: boolean;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  displayShoes: Shoe[];
  setDisplayShoes: React.Dispatch<React.SetStateAction<Shoe[]>>;
  favoriteItems: Shoe[];
  setFavoriteItems: React.Dispatch<React.SetStateAction<Shoe[]>>;
}

export const CartContext = createContext<CartContextType | null>(null);
