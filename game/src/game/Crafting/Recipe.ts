export interface Recipe {
  id: string;
  name: string;
  ingredients: { id: string; quantity: number }[];
  result: { id: string; quantity: number };
}
