'use server';
/**
 * @fileOverview An AI agent for personalized food safety analysis.
 *
 * - analyzeFoodSafety - A function that analyzes food label data against a user's health profile.
 * - AnalyzeFoodSafetyInput - The input type for the analyzeFoodSafety function.
 * - AnalyzeFoodSafetyOutput - The return type for the analyzeFoodSafety function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AnalyzeFoodSafetyInputSchema = z.object({
  foodLabelData: z.object({
    ingredients: z.string().describe('A comprehensive list of ingredients from the food label.'),
    nutritionalInfo: z.string().describe('Detailed nutritional information from the food label (e.g., calories, fat, sugar, sodium).'),
  }).describe('Extracted data from the food label.'),
  userHealthProfile: z.object({
    healthConditions: z.array(z.string()).describe('A list of health conditions the user has (e.g., "diabetes", "celiac disease", "high blood pressure").'),
    dietaryPreferences: z.array(z.string()).describe('A list of dietary preferences or allergies the user has (e.g., "vegetarian", "vegan", "gluten-free", "nut-allergy").'),
  }).describe('The user\'s personalized health profile.'),
});
export type AnalyzeFoodSafetyInput = z.infer<typeof AnalyzeFoodSafetyInputSchema>;

// Output Schema
const AnalyzeFoodSafetyOutputSchema = z.object({
  safetyVerdict: z.enum(['safe', 'moderate', 'not recommended']).describe('The personalized safety verdict for the food item: "safe", "moderate", or "not recommended".'),
  explanation: z.string().describe('A clear, actionable explanation of the safety verdict, highlighting reasons for the assessment.'),
  warnings: z.array(z.string()).describe('A list of specific warnings or concerns based on the user\'s health profile and the food data.'),
});
export type AnalyzeFoodSafetyOutput = z.infer<typeof AnalyzeFoodSafetyOutputSchema>;

// Wrapper function
export async function analyzeFoodSafety(input: AnalyzeFoodSafetyInput): Promise<AnalyzeFoodSafetyOutput> {
  return personalizedFoodSafetyAnalysisFlow(input);
}

// Prompt definition
const prompt = ai.definePrompt({
  name: 'personalizedFoodSafetyAnalysisPrompt',
  input: { schema: AnalyzeFoodSafetyInputSchema },
  output: { schema: AnalyzeFoodSafetyOutputSchema },
  prompt: `You are an expert nutritionist and food safety analyst. Your task is to evaluate a food item's label data against a user's specific health profile and provide a personalized safety verdict.

User's Health Profile:
Health Conditions: {{{userHealthProfile.healthConditions}}}
Dietary Preferences/Allergies: {{{userHealthProfile.dietaryPreferences}}}

Food Label Data:
Ingredients: {{{foodLabelData.ingredients}}}
Nutritional Information: {{{foodLabelData.nutritionalInfo}}}

Based on the provided information, determine if the food is "safe", "moderate", or "not recommended" for the user.
Provide a clear, actionable explanation for your verdict, specifically mentioning which ingredients or nutritional aspects are relevant to the user's conditions or preferences.
Also, list any specific warnings or concerns in bullet points.

Examples for Verdict and Explanation:
- If user has "diabetes" and the food has "high sugar", verdict might be "not recommended" with explanation pointing to sugar content.
- If user has "gluten-free" preference and ingredients contain "wheat", verdict might be "not recommended".
- If user has "nut-allergy" and ingredients contain "peanuts", verdict must be "not recommended".
- If user has no relevant conditions/preferences and food is generally healthy, verdict might be "safe".
- If a condition like "high blood pressure" means high sodium is a concern, and the food has moderate sodium, verdict might be "moderate".

Ensure your response is structured as a JSON object matching the output schema.`,
});

// Flow definition
const personalizedFoodSafetyAnalysisFlow = ai.defineFlow(
  {
    name: 'personalizedFoodSafetyAnalysisFlow',
    inputSchema: AnalyzeFoodSafetyInputSchema,
    outputSchema: AnalyzeFoodSafetyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate food safety analysis output.');
    }
    return output;
  }
);
