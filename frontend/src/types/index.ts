// User types
export interface User {
  id: string;
  email: string;
  name: string;
  dietaryPreferences: DietaryPreference[];
  skillLevel: SkillLevel;
  createdAt: string;
  updatedAt: string;
}

export type DietaryPreference = 
  | 'vegetarian' 
  | 'vegan' 
  | 'gluten-free' 
  | 'dairy-free' 
  | 'nut-free' 
  | 'halal' 
  | 'kosher';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

// Ingredient types
export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  unit: string;
  nutritionalInfo?: NutritionalInfo;
}

export type IngredientCategory = 
  | 'vegetables' 
  | 'fruits' 
  | 'meat' 
  | 'seafood' 
  | 'dairy' 
  | 'grains' 
  | 'spices' 
  | 'condiments' 
  | 'other';

export interface UserIngredient {
  id: string;
  userId: string;
  ingredientId: string;
  ingredient: Ingredient;
  quantity: number;
  expirationDate?: string;
  addedAt: string;
}

// Recipe types
export interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisineType: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficultyLevel: SkillLevel;
  instructions: string;
  imageUrl: string;
  ingredients: RecipeIngredient[];
  nutritionalInfo: NutritionalInfo;
  avgRating: number;
  ratingCount: number;
  createdAt: string;
}

export interface RecipeIngredient {
  id: string;
  recipeId: string;
  ingredientId: string;
  ingredient: Ingredient;
  quantity: number;
  unit: string;
  optional: boolean;
}

export interface RecipeSuggestion extends Recipe {
  matchPercentage: number;
  missingIngredients: Ingredient[];
  hasIngredients: Ingredient[];
}

// Nutritional info
export interface NutritionalInfo {
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

// Rating types
export interface Rating {
  id: string;
  userId: string;
  recipeId: string;
  rating: number;
  review?: string;
  createdAt: string;
}

// Cooking history
export interface CookingHistory {
  id: string;
  userId: string;
  recipeId: string;
  recipe: Recipe;
  cookedAt: string;
  modifications?: string;
}

// Favorite
export interface Favorite {
  id: string;
  userId: string;
  recipeId: string;
  recipe: Recipe;
  savedAt: string;
}

// Filter types
export interface RecipeFilters {
  cuisineType?: string[];
  maxPrepTime?: number;
  maxCookTime?: number;
  difficultyLevel?: SkillLevel[];
  dietaryPreferences?: DietaryPreference[];
  minMatchPercentage?: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// Made with Bob
