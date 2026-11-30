import { getAllRecipes } from './recipeDatabase';
import { seedSampleRecipes } from '../utils/seedSampleRecipes';

export async function loadRecipes() {
  await seedSampleRecipes();
  return getAllRecipes();
}
