import { useState, useEffect } from 'react';
import RecipeList from '../../components/RecipeList/RecipeList';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import IngredientFilter from '../../components/IngredientFilter/IngredientFilter';
import RecipeForm from '../../components/RecipeForm/RecipeForm';
import { ingredientLibrary } from '../../data/recipe';
import {
  clearEditingRecipeId,
  readEditingRecipeId,
  writeEditingRecipeId,
} from '../../data/editingSession';
import { useRecipes } from '../../context/recipesContext';
import { useStore } from '../../context/useStore';
import './Edit.css';

const ingredientById = new Map(
  ingredientLibrary.map((ingredient) => [ingredient.id, ingredient])
);

function ingredientLabel(item) {
  if (typeof item === 'string') return item;
  return item.name ?? ingredientById.get(item.id)?.name ?? item.id;
}

function ingredientKey(item) {
  return typeof item === 'string' ? item : item.id;
}

function Edit() {
  const {
    recipes,
    loading,
    addRecipe: addRecipeToDatabase,
    updateRecipe: updateRecipeInDatabase,
    deleteRecipe: deleteRecipeFromDatabase,
  } = useRecipes();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIngredient, setSelectedIngredient] = useState('All');
  const [editingRecipeId, setEditingRecipeId] = useState(() =>
    readEditingRecipeId()
  );
  const { showToast } = useStore();

  const editingRecipe = editingRecipeId
    ? (recipes.find((recipe) => String(recipe.id) === editingRecipeId) ?? null)
    : null;

  // Drop a stale editing session once recipes have loaded.
  useEffect(() => {
    if (loading || !editingRecipeId) return;

    const exists = recipes.some(
      (recipe) => String(recipe.id) === editingRecipeId
    );

    if (!exists) clearEditingRecipeId();
  }, [loading, recipes, editingRecipeId]);

  // Add recipe
  const addRecipe = async (newRecipe) => {
    const saved = await addRecipeToDatabase(newRecipe);

    if (!saved) {
      showToast('Could not add recipe', {
        id: 'recipe-add-error',
        type: 'error',
      });
      return false;
    }

    showToast(`"${saved.title ?? saved.name ?? 'Recipe'}" added`, {
      id: 'recipe-add',
      type: 'success',
    });

    return true;
  };

  // Delete recipe
  const handleDeleteRecipe = async (id) => {
    const deletedRecipe = recipes.find(
      (recipe) => String(recipe.id) === String(id)
    );

    const deleted = await deleteRecipeFromDatabase(id);

    if (!deleted) {
      showToast('Could not delete recipe', {
        id: 'recipe-delete-error',
        type: 'error',
      });
      return;
    }

    if (editingRecipeId && String(editingRecipeId) === String(id)) {
      setEditingRecipeId(null);
      clearEditingRecipeId();
    }

    showToast(
      deletedRecipe
        ? `"${deletedRecipe.title ?? deletedRecipe.name ?? 'Recipe'}" deleted`
        : 'Recipe deleted',
      { id: 'recipe-delete', type: 'success' }
    );
  };

  // Select recipe for editing
  const editRecipe = (recipe) => {
    setEditingRecipeId(String(recipe.id));
    writeEditingRecipeId(recipe.id);
  };

  const cancelEdit = () => {
    setEditingRecipeId(null);
    clearEditingRecipeId();
  };

  // Update recipe
  const updateRecipe = async (updatedRecipe) => {
    const saved = await updateRecipeInDatabase(updatedRecipe);

    if (!saved) {
      showToast('Could not update recipe', {
        id: 'recipe-update-error',
        type: 'error',
      });
      return false;
    }

    setEditingRecipeId(null);
    clearEditingRecipeId();
    showToast(`"${saved.title ?? saved.name ?? 'Recipe'}" updated`, {
      id: 'recipe-update',
      type: 'success',
    });

    return true;
  };

  const seenIngredients = new Set();
  const ingredients = [];

  recipes.forEach((recipe) => {
    (recipe.ingredients ?? []).forEach((item) => {
      const id = ingredientKey(item);

      if (!id || seenIngredients.has(id)) return;

      seenIngredients.add(id);
      ingredients.push({ value: id, label: ingredientLabel(item) });
    });
  });

  const filteredRecipes = recipes.filter((recipe) => {
    const search = searchTerm.trim().toLowerCase();
    const title = recipe.title ?? recipe.name ?? '';

    const matchesTitle = title.toLowerCase().includes(search);

    const matchesIngredients = (recipe.ingredients ?? []).some((item) =>
      ingredientLabel(item).toLowerCase().includes(search)
    );

    const matchesCategory =
      selectedCategory === 'All' || recipe.category === selectedCategory;

    const matchesIngredient =
      selectedIngredient === 'All' ||
      (recipe.ingredients ?? []).some(
        (item) => ingredientKey(item) === selectedIngredient
      );

    return (
      (matchesTitle || matchesIngredients) &&
      matchesCategory &&
      matchesIngredient
    );
  });

  if (loading) {
    return (
      <div className="editPage">
        <p className="editEmpty">Loading recipes...</p>
      </div>
    );
  }

  return (
    <div className="editPage">
      <h1>MyRecipes</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <IngredientFilter
        ingredients={ingredients}
        selectedIngredient={selectedIngredient}
        setSelectedIngredient={setSelectedIngredient}
      />

      <RecipeForm
        key={editingRecipe ? editingRecipe.id : 'new'}
        onAddRecipe={addRecipe}
        editingRecipe={editingRecipe}
        onUpdateRecipe={updateRecipe}
        onCancelEdit={cancelEdit}
      />

      {filteredRecipes.length === 0 ? (
        <p className="editEmpty">No recipes match your filters yet.</p>
      ) : (
        <RecipeList
          recipes={filteredRecipes}
          onDeleteRecipe={handleDeleteRecipe}
          onEditRecipe={editRecipe}
        />
      )}
    </div>
  );
}

export default Edit;
