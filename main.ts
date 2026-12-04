// Fridge Raid Breakfast: builds the recipe card line by line and
// writes it to /output/entry.txt.
// Revised: named the dish and pinned down the protein count.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "THE 9-MINUTE MUGSHOT SCRAMBLE (serves 1, about $2.40)",
  "You need: 3 eggs, 100 g cottage cheese, 1 handful baby spinach (30 g), 20 g grated cheddar, 1 slice of toast, 1 tsp butter, salt, pepper, chilli flakes.",
  "1. Crack the eggs into a mug, add a pinch of salt and whisk with a fork for 20 seconds.",
  "2. Melt the butter in a pan on medium heat, throw in the spinach and stir 1 minute until it wilts.",
  "3. Pour in the eggs. Stir slowly with a spatula, pushing the pan's edges to the middle, 2 minutes.",
  "4. When the eggs are almost set but still glossy, fold in the cottage cheese and cheddar, 30 seconds more, then kill the heat.",
  "5. Pile everything onto the toast, finish with pepper and chilli flakes, eat straight from the pan if nobody is watching.",
  "Protein per serving: about 34 g. Cost stays under $5 even if the eggs were fancy.",
];

const recipe = lines.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
