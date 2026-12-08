import type { LlmReply } from './jobs.js';

export const Subjects = {
  RecipeCreated: 'recipe.created',
  EnricherLlmReply: 'enricher.llm-reply',
} as const;

/** Carries the recipe content: the enricher needs nothing else for its prompt */
export interface RecipeCreated {
  ingredients: string[];
  recipeId: string;
  steps: string[];
  title: string;
}

export interface MessageMap {
  [Subjects.EnricherLlmReply]: LlmReply;
  [Subjects.RecipeCreated]: RecipeCreated;
}

export type Subject = keyof MessageMap;