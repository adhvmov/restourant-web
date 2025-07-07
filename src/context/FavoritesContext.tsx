import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { MenuItem } from '../types';

interface FavoritesState {
  items: string[]; // Array of item IDs
}

interface FavoritesContextType {
  favorites: FavoritesState;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

type FavoritesAction = 
  | { type: 'ADD_FAVORITE'; payload: string }
  | { type: 'REMOVE_FAVORITE'; payload: string };

const initialState: FavoritesState = {
  items: []
};

const favoritesReducer = (state: FavoritesState, action: FavoritesAction): FavoritesState => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      if (state.items.includes(action.payload)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case 'REMOVE_FAVORITE':
      return {
        ...state,
        items: state.items.filter(id => id !== action.payload)
      };
    default:
      return state;
  }
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, dispatch] = useReducer(favoritesReducer, initialState);

  const addFavorite = (id: string) => {
    dispatch({ type: 'ADD_FAVORITE', payload: id });
  };

  const removeFavorite = (id: string) => {
    dispatch({ type: 'REMOVE_FAVORITE', payload: id });
  };

  const isFavorite = (id: string) => {
    return favorites.items.includes(id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}; 