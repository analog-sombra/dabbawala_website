import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Interface definitions
interface ResDishInfo {
  Id: string;
  catName: string;
  title: string;
  price: string;
  vegNonVeg: string;
  isCustomizable: string;
  price1: string | null;
  price2: string | null;
  price3: string | null;
  price4: string | null;
  purPrice: string | null;
  purPrice1: string | null;
  purPrice2: string | null;
  purPrice3: string | null;
  purPrice4: string | null;
  sub1: string | null;
  sub2: string | null;
  sub3: string | null;
  sub4: string | null;
}

interface CartItem {
  id: number;
  dish: ResDishInfo;
  sub: string | null;
  quantity: number;
  price: string;
}

interface User {
  Id: string;
  username: string;
  contact: string;
}

interface Address {
  Id: string;
  loctype: string;
  address: string;
  userId: string;
  latitude?: string;
  longitude?: string;
}

interface RestaurantInfo {
  id: number;
  name: string;
  tax: string;
  address?: string;
  phone?: string;
  cuisineServed?: string;
}

interface UserData {
  user: User;
  selectedAddress: Address;
  deliveryCharge: number;
}

// Store state interface
interface OrderState {
  // Cart management
  cart: CartItem[];
  addToCart: (dish: ResDishInfo, sub?: string | null) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getCartItemCount: () => number;
  getCartTotal: () => number;

  // Restaurant information
  restaurantInfo: RestaurantInfo | null;
  setRestaurantInfo: (info: RestaurantInfo) => void;
  checkAndSetRestaurantInfo: (info: RestaurantInfo) => 'proceed' | 'confirm-replace';
  replaceRestaurantAndClearCart: (info: RestaurantInfo) => void;

  // User information
  userData: UserData | null;
  setUserData: (data: UserData) => void;
  clearUserData: () => void;

  // Navigation state
  returnUrl: string;
  setReturnUrl: (url: string) => void;

  // Helper functions for cart management
  getDishQuantityInCart: (dishId: string) => number;
  getSimpleDishInCart: (dishId: string) => CartItem | undefined;
  getAnyDishInCart: (dishId: string) => CartItem | undefined;
  removeDishFromCart: (dishId: string) => void;
  addDishToCartSmart: (dish: ResDishInfo) => 'added' | 'show-variants';
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      // Initial state
      cart: [],
      restaurantInfo: null,
      userData: null,
      returnUrl: '',

      // Cart management actions
      addToCart: (dish: ResDishInfo, sub: string | null = null) => {
        const state = get();
        const price = sub
          ? sub === dish.sub1
            ? dish.price1
            : sub === dish.sub2
            ? dish.price2
            : sub === dish.sub3
            ? dish.price3
            : sub === dish.sub4
            ? dish.price4
            : dish.price
          : dish.price;

        const newCartItem: CartItem = {
          id: Date.now() + Math.random(), // Generate unique ID
          dish,
          sub,
          quantity: 1,
          price: price || dish.price,
        };

        set({ cart: [...state.cart, newCartItem] });
      },

      removeFromCart: (id: number) => {
        const state = get();
        set({ cart: state.cart.filter((item) => item.id !== id) });
      },

      updateQuantity: (id: number, quantity: number) => {
        const state = get();
        if (quantity <= 0) {
          state.removeFromCart(id);
          return;
        }
        set({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => {
        set({ cart: [] });
      },

      getCartItemCount: () => {
        const state = get();
        return state.cart.reduce((total, item) => total + item.quantity, 0);
      },

      getCartTotal: () => {
        const state = get();
        return state.cart.reduce((total, item) => {
          return total + parseFloat(item.price) * item.quantity;
        }, 0);
      },

      // Restaurant information
      setRestaurantInfo: (info: RestaurantInfo) => {
        set({ restaurantInfo: info });
      },

      checkAndSetRestaurantInfo: (info: RestaurantInfo) => {
        const state = get();
        
        // If no existing restaurant info, just set it
        if (!state.restaurantInfo) {
          set({ restaurantInfo: info });
          return 'proceed';
        }
        
        // If same restaurant, just update info and proceed
        if (state.restaurantInfo.id === info.id) {
          set({ restaurantInfo: info });
          return 'proceed';
        }
        
        // If different restaurant and cart has items, ask for confirmation
        if (state.cart.length > 0) {
          return 'confirm-replace';
        }
        
        // If different restaurant but no cart items, just set it
        set({ restaurantInfo: info });
        return 'proceed';
      },

      replaceRestaurantAndClearCart: (info: RestaurantInfo) => {
        set({ 
          restaurantInfo: info,
          cart: [],
          userData: null // Also clear user data as it might be tied to the previous restaurant
        });
      },

      // User information
      setUserData: (data: UserData) => {
        set({ userData: data });
      },

      clearUserData: () => {
        set({ userData: null });
      },

      // Navigation state
      setReturnUrl: (url: string) => {
        set({ returnUrl: url });
      },

      // Helper functions for cart management
      getDishQuantityInCart: (dishId: string) => {
        const state = get();
        const cartItems = state.cart.filter((item) => item.dish.Id === dishId);
        return cartItems.reduce((total, item) => total + item.quantity, 0);
      },

      getSimpleDishInCart: (dishId: string) => {
        const state = get();
        return state.cart.find((item) => item.dish.Id === dishId && !item.sub);
      },

      getAnyDishInCart: (dishId: string) => {
        const state = get();
        return state.cart.find((item) => item.dish.Id === dishId);
      },

      removeDishFromCart: (dishId: string) => {
        const state = get();
        // First try to remove simple dish
        const simpleDish = state.getSimpleDishInCart(dishId);
        if (simpleDish) {
          if (simpleDish.quantity > 1) {
            state.updateQuantity(simpleDish.id, simpleDish.quantity - 1);
          } else {
            state.removeFromCart(simpleDish.id);
          }
          return;
        }

        // If no simple dish, remove any variant of this dish
        const anyDish = state.getAnyDishInCart(dishId);
        if (anyDish) {
          if (anyDish.quantity > 1) {
            state.updateQuantity(anyDish.id, anyDish.quantity - 1);
          } else {
            state.removeFromCart(anyDish.id);
          }
        }
      },

      addDishToCartSmart: (dish: ResDishInfo) => {
        const state = get();
        const hasVariants = dish.sub1 || dish.sub2 || dish.sub3 || dish.sub4;

        if (hasVariants) {
          // For variant items, check if there's any variant already in cart
          const existingVariant = state.getAnyDishInCart(dish.Id);
          if (existingVariant && existingVariant.sub) {
            // If there's a variant in cart, increment that variant
            state.updateQuantity(existingVariant.id, existingVariant.quantity + 1);
            return 'added';
          } else {
            // If no variant in cart, this will be handled by the component
            // (opening variant selection modal)
            return 'show-variants';
          }
        } else {
          // For simple items, add or increment
          const existingItem = state.getSimpleDishInCart(dish.Id);
          if (existingItem) {
            state.updateQuantity(existingItem.id, existingItem.quantity + 1);
          } else {
            state.addToCart(dish);
          }
          return 'added';
        }
      },
    }),
    {
      name: 'dabbawala-order-storage', // name of the item in localStorage
      partialize: (state) => ({
        cart: state.cart,
        restaurantInfo: state.restaurantInfo,
        userData: state.userData,
        returnUrl: state.returnUrl,
      }), // only persist these fields
    }
  )
);

// Export types for use in components
export type { CartItem, ResDishInfo, User, Address, RestaurantInfo, UserData };