import { createContext, useContext } from 'react';

export const RecipesContext = createContext(null);

export function useRecipes() {
  const context = useContext(RecipesContext);

  if (!context) {
    throw new Error('useRecipes must be used inside RecipesProvider');
  }

  return context;
}
