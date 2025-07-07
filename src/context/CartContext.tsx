import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { MenuItem } from '../types';
import { APP_CONSTANTS } from '../config/appConfig';

type AreaKey = keyof typeof APP_CONSTANTS.DELIVERY_FEES_BY_AREA;

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  selectedArea: AreaKey;
}

type CartAction = 
  | { type: 'ADD_ITEM'; payload: MenuItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_AREA'; payload: AreaKey };

interface CartContextType {
  cart: CartState;
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setArea: (area: AreaKey) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Get default area (first one in the list)
const defaultArea = Object.keys(APP_CONSTANTS.DELIVERY_FEES_BY_AREA)[0] as AreaKey;

const calculateCartTotals = (items: CartItem[], area: AreaKey) => {
  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? APP_CONSTANTS.DELIVERY_FEES_BY_AREA[area] : 0;
  return {
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee
  };
};

const initialState: CartState = {
  items: [],
  subtotal: 0,
  deliveryFee: 0,
  total: 0,
  selectedArea: defaultArea
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
      let updatedItems: CartItem[];

      if (existingItemIndex >= 0) {
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems, state.selectedArea)
      };
    }

    case 'REMOVE_ITEM': {
      const updatedItems = state.items.filter(item => item.id !== action.payload);
      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems, state.selectedArea)
      };
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      let updatedItems: CartItem[];

      if (quantity <= 0) {
        updatedItems = state.items.filter(item => item.id !== id);
      } else {
        updatedItems = state.items.map(item => 
          item.id === id ? { ...item, quantity } : item
        );
      }

      return {
        ...state,
        items: updatedItems,
        ...calculateCartTotals(updatedItems, state.selectedArea)
      };
    }

    case 'SET_AREA': {
      return {
        ...state,
        selectedArea: action.payload,
        ...calculateCartTotals(state.items, action.payload)
      };
    }

    case 'CLEAR_CART': {
      return initialState;
    }

    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item: MenuItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setArea = (area: AreaKey) => {
    dispatch({ type: 'SET_AREA', payload: area });
  };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, setArea }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};