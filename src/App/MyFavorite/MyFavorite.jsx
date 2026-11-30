import { useStore } from '../../context/useStore';
import { useRecipes } from '../../context/recipesContext';
import RecipeLibraryCard from '../../components/RecipeLibraryCard/RecipeLibraryCard';
import { useAddToShoppingList } from '../../hooks/useAddToShoppingList';
import './MyFavorite.css';

function MyFavorite() {
  const { showToast } = useStore();
  const addRecipeToShoppingList = useAddToShoppingList();
  const { recipes, loading, toggleFavorite } = useRecipes();

  const favoriteRecipes = recipes.filter((recipe) => recipe.favorite);

  const handleToggleFavorite = async (recipe) => {
    const nextFavorite = !recipe.favorite;
    const title = recipe.title ?? recipe.name ?? 'Recipe';

    showToast(
      nextFavorite
        ? `"${title}" added to favorites`
        : `"${title}" removed from favorites`,
      { id: 'recipe-favorite', type: 'success' }
    );

    const saved = await toggleFavorite(recipe.id);

    if (!saved) {
      showToast('Could not update favorite', {
        id: 'recipe-favorite-error',
        type: 'error',
      });
    }
  };

  return (
    <div className="myFavoritePage">
      <h1>My Favorite Recipes</h1>
      <p>Recipes you marked as favorite from the MyRecipe book.</p>

      {loading ? (
        <p className="myFavoriteEmpty">Loading recipes…</p>
      ) : favoriteRecipes.length === 0 ? (
        <p className="myFavoriteEmpty">
          No favorite recipes yet. Open MyRecipe and tap Favorite on a recipe.
        </p>
      ) : (
        <div className="favoriteRecipeGrid">
          {favoriteRecipes.map((recipe) => (
            <RecipeLibraryCard
              key={recipe.id}
              recipe={recipe}
              onToggleFavorite={handleToggleFavorite}
              onAddIngredients={addRecipeToShoppingList}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyFavorite;
