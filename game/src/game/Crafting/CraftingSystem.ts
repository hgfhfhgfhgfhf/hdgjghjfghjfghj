import { Recipe } from './Recipe';
import recipesData from './recipes.json';
import { InventoryItem } from '../Scene/Scene';

export class CraftingSystem {
  private recipes: Recipe[] = recipesData as Recipe[];

  canCraft(recipeId: string, inventory: InventoryItem[]): boolean {
    const recipe = this.recipes.find((entry) => entry.id === recipeId);
    if (!recipe) {
      return false;
    }
    return recipe.ingredients.every((ingredient) => {
      const item = inventory.find((entry) => entry.id === ingredient.id);
      return item && item.quantity >= ingredient.quantity;
    });
  }

  craft(recipeId: string, inventory: InventoryItem[]): InventoryItem | null {
    const recipe = this.recipes.find((entry) => entry.id === recipeId);
    if (!recipe) {
      return null;
    }
    if (!this.canCraft(recipeId, inventory)) {
      return null;
    }
    return {
      id: recipe.result.id,
      name: recipe.name,
      quantity: recipe.result.quantity
    };
  }

  getRecipes(): Recipe[] {
    return [...this.recipes];
  }
}
