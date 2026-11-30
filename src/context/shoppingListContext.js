import { createContext, useContext } from 'react';

export const ShoppingListContext = createContext(null);

export function useShoppingList() {
  const context = useContext(ShoppingListContext);

  if (!context) {
    throw new Error('useShoppingList must be used inside ShoppingListProvider');
  }

  return context;
}
