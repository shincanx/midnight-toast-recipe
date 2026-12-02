import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Soy-Honey Butter Toast — one thick slice of milk bread plus
// four ordinary pantry ingredients, turned into a salty-sweet caramel
// toast in three minutes with one pan.
const recipe = `Midnight Soy-Honey Butter Toast

One thick slice of milk bread, toasted until the edges crisp and the middle stays soft. Melt 1 tablespoon of salted butter in a small pan until it foams and smells nutty, then whisk in 1 teaspoon of soy sauce and 1 teaspoon of honey until it turns into a glossy, salty caramel. Brush it generously over the hot toast so it soaks into the crumb. Scatter a pinch of toasted sesame seeds on top. Salty, sweet, buttery, with a nutty crunch at the end — like the best thing on a midnight diner menu, made in three minutes with one pan.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check gate: the bounty requires /output/entry.txt to be UTF-8 text
// of 1-600 characters, not only whitespace. Refuse to write anything that
// would fail the gate.
const chars = [...recipe];
if (chars.length < 1 || chars.length > 600) {
  throw new Error(`gate: recipe is ${chars.length} chars, must be 1-600`);
}
if (recipe.trim().length === 0) {
  throw new Error("gate: recipe must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
console.log(`wrote entry.txt: ${chars.length} chars`);
