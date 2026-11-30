import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from './useStore';
import { RecipesContext } from './recipesContext';
import { loadRecipes } from '../data/loadRecipes';
import {
  deleteRecipe as deleteRecipeFromDatabase,
  saveRecipe,
  setRecipeFavorite,
} from '../data/recipeDatabase';

function idMatches(left, right) {
  return String(left) === String(right);
}

export function RecipesProvider({ children }) {
  const { showToast } = useStore();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadedRef = useRef(false);
  const recipesRef = useRef(recipes);

  useEffect(() => {
    recipesRef.current = recipes;
  }, [recipes]);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    loadRecipes()
      .then((storedRecipes) => {
        setRecipes(storedRecipes);
      })
      .catch((error) => {
        console.error('Error loading recipes:', error);
        showToast('Could not load recipes', {
          id: 'recipes-load-error',
          type: 'error',
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [showToast]);

  const addRecipe = useCallback(async (newRecipe) => {
    try {
      const recipe = {
        ...newRecipe,
        id: newRecipe.id ?? crypto.randomUUID(),
      };

      await saveRecipe(recipe);
      setRecipes((previous) => [...previous, recipe]);
      return recipe;
    } catch (error) {
      console.error('Error adding recipe:', error);
      return false;
    }
  }, []);

  const updateRecipe = useCallback(async (updatedRecipe) => {
    try {
      await saveRecipe(updatedRecipe);
      setRecipes((previous) =>
        previous.map((recipe) =>
          idMatches(recipe.id, updatedRecipe.id) ? updatedRecipe : recipe
        )
      );
      return updatedRecipe;
    } catch (error) {
      console.error('Error updating recipe:', error);
      return false;
    }
  }, []);

  const deleteRecipe = useCallback(async (id) => {
    try {
      await deleteRecipeFromDatabase(id);
      setRecipes((previous) =>
        previous.filter((recipe) => !idMatches(recipe.id, id))
      );
      return true;
    } catch (error) {
      console.error('Error deleting recipe:', error);
      return false;
    }
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    const current = recipesRef.current.find((recipe) =>
      idMatches(recipe.id, id)
    );
    if (!current) return false;

    const nextFavorite = !current.favorite;

    const applyFavorite = (favorite) =>
      setRecipes((previous) =>
        previous.map((recipe) =>
          idMatches(recipe.id, current.id) ? { ...recipe, favorite } : recipe
        )
      );

    applyFavorite(nextFavorite);

    try {
      await setRecipeFavorite(current.id, nextFavorite);
      return true;
    } catch (error) {
      console.error('Error updating favorite:', error);
      applyFavorite(!nextFavorite);
      return false;
    }
  }, []);

  const value = useMemo(
    () => ({
      recipes,
      loading,
      addRecipe,
      updateRecipe,
      deleteRecipe,
      toggleFavorite,
    }),
    [recipes, loading, addRecipe, updateRecipe, deleteRecipe, toggleFavorite]
  );

  return (
    <RecipesContext.Provider value={value}>{children}</RecipesContext.Provider>
  );
}
