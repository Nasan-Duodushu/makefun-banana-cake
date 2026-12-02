// One Pound, One Perfect Banana Cake — u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// A complete classic banana cake built on one pound each of flour, butter,
// sugar, eggs and very ripe bananas, every amount in pounds and grams, with
// timed steps, two variations and three fail-proof tips. Written to read
// like a home baking editor's tested recipe, not a list of ingredients.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 1000;

const RECIPE = {
  title: "One-Pound Banana Cake",
  ingredients: [
    "1 lb (454 g) flour",
    "1 lb (454 g) soft butter",
    "1 lb (454 g) caster sugar",
    "1 lb (454 g) eggs, beaten",
    "1 lb (454 g) very ripe bananas, mashed with 1 tsp lemon juice",
    "1 tsp bicarbonate of soda, 1 tsp vanilla, pinch of salt",
  ],
  method: [
    "Heat oven to 180C (350F); grease two 900 g loaf tins.",
    "Beat butter and sugar pale, about 4 minutes.",
    "Beat in the eggs and vanilla, a little at a time.",
    "Fold in flour, bicarbonate and salt, then the bananas.",
    "Divide between the tins and bake 55-60 minutes, until a skewer comes out clean.",
    "Cool 10 minutes in the tin, then turn out.",
  ],
  variations: [
    "Chocolate: swap 100 g flour for cocoa.",
    "Crunch: add 100 g walnuts and a pinch of cinnamon.",
  ],
  tips: [
    "Use black-spotted bananas, never yellow: the flavour lives in the ripeness.",
    "Stop folding once the flour disappears, or the crumb turns tough.",
    "Bake low so the centre rises evenly, not domed and cracked.",
  ],
};

function render(r: typeof RECIPE): string {
  const lines: string[] = [r.title + "."];
  lines.push("You need: " + r.ingredients.join("; ") + ".");
  r.method.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("Variations: " + r.variations.join(" "));
  lines.push("Tips: " + r.tips.join(" "));
  return lines.join(" ");
}

const ENTRY = render(RECIPE);

function main(): void {
  const problems: string[] = [];
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) problems.push("withinChars");
  for (const need of ["flour", "butter", "sugar", "eggs", "bananas"]) {
    if (!ENTRY.toLowerCase().includes(need)) problems.push(`missing:${need}`);
  }
  if (!/454 g/.test(ENTRY)) problems.push("gramsGiven");
  if (!/180C/.test(ENTRY)) problems.push("ovenTemp");
  if (problems.length > 0) {
    throw new Error(`entry failed checks: ${problems.join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  console.log(`wrote ${OUT_PATH}`);
}

main();
