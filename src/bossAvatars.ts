export const BOSS_SEEDS = [
  'bialetti.svg',
  'cappuccino-machine.svg',
  'cezve-2.svg',
  'cezve.svg',
  'chemex.svg',
  'coffee-bean.svg',
  'coffee-filter.svg',
  'coffee-grinder.svg',
  'coffee-hearts.svg',
  'coffee-latte-macchiato.svg',
  'coffee-maker-2.svg',
  'coffee-maker.svg',
  'coffee-milk-bottles.svg',
  'coffee-pad.svg',
  'coffee-pot-empty.svg',
  'coffee-pot-full.svg',
  'coffee-pot-heart.svg',
  'coffee-shop.svg',
  'coffee-whipped-cream.svg',
  'cup-coffee-heart.svg',
  'cup-coffee-top-view.svg',
  'espresso-cappuccino-machine.svg',
  'espresso-machine-2.svg',
  'espresso-machine.svg',
  'glass-coffee-mug.svg',
  'ice-coffee-love.svg',
  'ice-coffee-top-view.svg',
  'ice-coffee.svg',
  'jar-coffee-beans.svg',
  'milk.svg',
  'organic-coffee.svg',
  'sachet-coffee.svg',
  'sachet-sugar.svg',
  'sugar-pot.svg',
  'take-away-coffee-2.svg',
  'take-away-coffee-3.svg',
  'take-away-coffee.svg'
];

export const BOSS_SEED_COUNT = BOSS_SEEDS.length;

export function bossUrlForSeed(seed: string): string {
  // Returns the path to the SVG file stored in the public directory
  // import.meta.env.BASE_URL automatically adds the required prefix (e.g. /coffee-quiz/)
  return `${import.meta.env.BASE_URL}${seed}`;
}

const DICEBEAR_BASE = 'https://api.dicebear.com/9.x/bottts-neutral/svg';

export function remoteBossUrlForSeed(seed: string): string {
  const params = new URLSearchParams({
    seed,
    backgroundColor: 'fffbeb',
    radius: '8',
  });
  return `${DICEBEAR_BASE}?${params.toString()}`;
}

/** Deterministic boss seed for a question number (stable across loads). */
export function bossSeedForQuestion(questionNumber: number): string {
  const seedMultiplier = 13; // Simple prime multiplier for pseudo-random distribution
  const idx = (questionNumber * seedMultiplier) % BOSS_SEEDS.length;
  return BOSS_SEEDS[idx];
}

export function preloadBossAvatars(): void {
  BOSS_SEEDS.forEach((seed) => {
    const img = new Image();
    img.src = bossUrlForSeed(seed);
  });
}
