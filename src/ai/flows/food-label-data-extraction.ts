'use server';
/**
 * @fileOverview A Genkit flow that extracts ingredients and nutritional information from a food label image.
 *
 * - extractFoodLabelData - A function that handles the food label data extraction process.
 * - FoodLabelDataExtractionInput - The input type for the extractFoodLabelData function.
 * - FoodLabelDataExtractionOutput - The return type for the extractFoodLabelData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FoodLabelDataExtractionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a food label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FoodLabelDataExtractionInput = z.infer<typeof FoodLabelDataExtractionInputSchema>;

const FoodLabelDataExtractionOutputSchema = z.object({
  ingredients: z
    .array(z.string())
    .describe('A list of all ingredients found on the food label.'),
  nutritionalInformation: z
    .object({
      calories: z.string().optional().describe('Total calories per serving.'),
      totalFat: z.string().optional().describe('Total fat per serving.'),
      saturatedFat: z.string().optional().describe('Saturated fat per serving.'),
      transFat: z.string().optional().describe('Trans fat per serving.'),
      cholesterol: z.string().optional().describe('Cholesterol per serving.'),
      sodium: z.string().optional().describe('Sodium per serving.'),
      totalCarbohydrates: z.string().optional().describe('Total carbohydrates per serving.'),
      dietaryFiber: z.string().optional().describe('Dietary fiber per serving.'),
      totalSugars: z.string().optional().describe('Total sugars per serving.'),
      addedSugars: z.string().optional().describe('Added sugars per serving.'),
      protein: z.string().optional().describe('Protein per serving.'),
      vitaminD: z.string().optional().describe('Vitamin D per serving.'),
      calcium: z.string().optional().describe('Calcium per serving.'),
      iron: z.string().optional().describe('Iron per serving.'),
      potassium: z.string().optional().describe('Potassium per serving.'),
      // Add other common nutrients as needed, e.g., 'Serving Size', 'Servings Per Container'
      servingSize: z.string().optional().describe('Serving size of the food item.'),
      servingsPerContainer: z.string().optional().describe('Number of servings per container.'),
    })
    .describe(
      'Detailed nutritional information per serving, including calories, macronutrients, and key micronutrients.'
    ),
});
export type FoodLabelDataExtractionOutput = z.infer<typeof FoodLabelDataExtractionOutputSchema>;

const extractFoodLabelDataPrompt = ai.definePrompt({
  name: 'extractFoodLabelDataPrompt',
  input: { schema: FoodLabelDataExtractionInputSchema },
  output: { schema: FoodLabelDataExtractionOutputSchema },
  prompt: `You are an expert at extracting information from food labels.

Carefully analyze the provided image of a food label. Your task is to accurately extract two main pieces of information:
1. A comprehensive list of all ingredients.
2. Detailed nutritional information, including calories, macronutrients (fat, carbohydrates, protein), and key micronutrients (e.g., sodium, vitamins, minerals).

If a specific nutritional value or ingredient list is not clearly visible or present, omit it from the output or leave the field empty where applicable.

Format your response as a JSON object strictly adhering to the FoodLabelDataExtractionOutputSchema. Your output should contain two top-level keys: 'ingredients' (an array of strings) and 'nutritionalInformation' (an object with nutritional data).

Food Label Image: {{media url=photoDataUri}}`,
});

export async function extractFoodLabelData(input: FoodLabelDataExtractionInput): Promise<FoodLabelDataExtractionOutput> {
  const { output } = await extractFoodLabelDataFlow(input);
  return output!;
}

const foodLabelDataExtractionFlow = ai.defineFlow(
  {
    name: 'foodLabelDataExtractionFlow',
    inputSchema: FoodLabelDataExtractionInputSchema,
    outputSchema: FoodLabelDataExtractionOutputSchema,
  },
  async (input) => {
    const { output } = await extractFoodLabelDataPrompt(input);
    return output!;
  }
);
