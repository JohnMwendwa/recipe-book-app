import { Recipe } from "../types/Recipe";

export const RECIPE_STORAGE_KEY = "recipe-book-app:recipes:v1";

function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const recipe = value as Record<string, unknown>;

  return (
    typeof recipe.id === "string" &&
    typeof recipe.name === "string" &&
    typeof recipe.description === "string" &&
    Array.isArray(recipe.ingredients) &&
    recipe.ingredients.every((ingredient) => typeof ingredient === "string") &&
    typeof recipe.instructions === "string" &&
    typeof recipe.isFavorite === "boolean" &&
    typeof recipe.image === "string"
  );
}

export function loadRecipes(fallback: Recipe[]): Recipe[] {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedRecipes = window.localStorage.getItem(RECIPE_STORAGE_KEY);

    if (storedRecipes === null) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(storedRecipes);

    if (!Array.isArray(parsed) || !parsed.every(isRecipe)) {
      return fallback;
    }

    return parsed;
  } catch {
    // Keep the app usable when storage is unavailable or contains invalid JSON.
    return fallback;
  }
}

export function saveRecipes(recipes: Recipe[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(recipes));
  } catch {
    // Storage can be disabled or full; the in-memory app should still work.
  }
}
