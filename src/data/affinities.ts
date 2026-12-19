// The twelve affinities, in Psypher Calendar order (lunar month 1 to 12), with the rival and
// ally relationships and the quiz result text. Every page of the affinities section reads this file.

export type AffinitySlug =
  | 'blood'
  | 'space'
  | 'fire'
  | 'light'
  | 'spirit'
  | 'earth'
  | 'poison'
  | 'time'
  | 'ice'
  | 'dark'
  | 'electric'
  | 'air';

export type Polarity = 'Yang' | 'Yin' | 'Neutral';

export interface Ability {
  name: string;
  description: string;
}

export interface Affinity {
  slug: AffinitySlug;
  name: string;
  month: number;
  polarity: Polarity;
  transition: string | null;
  theme: string;
  tagline: string;
  weapon: string;
  fightingStyle: Ability;
  symbol: string;
  color: string;
  texture: string;
  scent: string;
  movement: string;
  density: string | null;
  abilities: readonly Ability[];
  rival: AffinitySlug;
  allies: readonly AffinitySlug[];
  result: { label: string; text: string };
}

export interface AffinityPair {
  first: AffinitySlug;
  second: AffinitySlug;
  text: string;
}

// The real month each lunar month falls in: month 1 is April and month 12 is March.
export const CALENDAR_MONTHS: readonly string[] = [
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
  'January',
  'February',
  'March',
];

export const AFFINITIES: readonly Affinity[] = [
  {
    slug: 'blood',
    name: 'Blood',
    month: 1,
    polarity: 'Yang',
    transition: null,
    theme: 'Beginnings, vitality, sacrifice',
    tagline: 'Thick, arterial streams of crimson vitality surge and coil, flowing between life and sacrifice.',
    weapon: 'Bow',
    fightingStyle: { name: 'Kyūdō', description: 'Precision archery channeling life force into each shot.' },
    symbol: 'Single teardrop shape, point down, enclosed by a perfect circle',
    color: 'Deep red, crimson, dark maroon',
    texture: 'Viscous, syrupy, pulsing',
    scent: 'Metallic, iron-laced, coppery',
    movement: 'Slow drips to sudden torrents, sinewy and coiling',
    density: null,
    abilities: [
      { name: 'Restore', description: 'Heals allies at the cost of the Psypher’s own vitality.' },
      { name: 'Lifesteal', description: 'Drains enemy health to replenish the Psypher’s stamina.' },
      { name: 'Bolster', description: 'Enhances an ally’s endurance for a limited time.' },
    ],
    rival: 'poison',
    allies: [],
    result: { label: 'Warrior energy', text: 'You move first and ask questions later; resilience is your default state.' },
  },
  {
    slug: 'space',
    name: 'Space',
    month: 2,
    polarity: 'Yang',
    transition: null,
    theme: 'Expansion, possibility, transcendence',
    tagline: 'A midnight void, speckled with shifting stars, bends the horizon and distorts distance.',
    weapon: 'Cutlass',
    fightingStyle: { name: 'Buccaneer', description: 'Agile cutlass combat with acrobatic maneuvering.' },
    symbol: 'Three concentric rings with three dots evenly spaced on the outer ring',
    color: 'Deep indigo, void black, cosmic silver',
    texture: 'Silky, seamless, weightless',
    scent: 'Cold air, vacuum-like absence',
    movement: 'Warping, undulating, bending',
    density: null,
    abilities: [
      { name: 'Reflect', description: 'Redirects incoming attacks.' },
      { name: 'Teleport', description: 'Instantly relocates self or allies.' },
      { name: 'Copy', description: 'Mimics spatial abilities from others.' },
    ],
    rival: 'time',
    allies: [],
    result: { label: 'Restless curiosity', text: 'Stability bores you; you’re happiest mid-exploration.' },
  },
  {
    slug: 'fire',
    name: 'Fire',
    month: 3,
    polarity: 'Yang',
    transition: null,
    theme: 'Passion, destruction, rebirth',
    tagline: 'Amber and gold flames lash and flicker, consuming air in restless, scorching hunger.',
    weapon: 'Halberd',
    fightingStyle: { name: 'Naginatajutsu', description: 'Sweeping halberd strikes with relentless offense.' },
    symbol: 'Upward-pointing triangle, clean-lined, crowned by a small circle',
    color: 'Bright orange, gold, ember-red',
    texture: 'Flickering, crackling, fluid',
    scent: 'Smoky, charred, sulfurous',
    movement: 'Erratic bursts, leaping, spiraling',
    density: null,
    abilities: [
      { name: 'Burn', description: 'Inflicts lingering fire damage over time.' },
      { name: 'Exhaust', description: 'Drains enemy stamina while fueling the Psypher’s energy.' },
      { name: 'Copy', description: 'Mimics an elemental ability from an ally or enemy.' },
    ],
    rival: 'ice',
    allies: [],
    result: { label: 'Emotional intensity', text: 'You feel everything at full volume and act on it.' },
  },
  {
    slug: 'light',
    name: 'Light',
    month: 4,
    polarity: 'Yang',
    transition: null,
    theme: 'Illumination, truth, order',
    tagline: 'Rays of searing brilliance refract in cascading prisms, folding and slicing through shadow.',
    weapon: 'Mace',
    fightingStyle: { name: 'Kanabō', description: 'Heavy mace combat for defense and raw power.' },
    symbol: 'Inner circle with twelve triangles, of alternating sizes, radiating outward',
    color: 'Pure white, prismatic, ethereal gold',
    texture: 'Sharp, radiant, smooth',
    scent: 'Clean air, sunlit warmth',
    movement: 'Ripple-like, instantaneous, linear beams',
    density: null,
    abilities: [
      { name: 'Impenetrable', description: 'Generates shields to block attacks.' },
      { name: 'Absorb', description: 'Draws in energy from nearby light sources.' },
      { name: 'Bolster', description: 'Enhances an ally’s endurance.' },
    ],
    rival: 'dark',
    allies: ['fire', 'space'],
    result: { label: 'Guidance and revelation', text: 'You lead by seeing clearly what others miss.' },
  },
  {
    slug: 'spirit',
    name: 'Spirit',
    month: 5,
    polarity: 'Yang',
    transition: null,
    theme: 'Willpower, energy, soul',
    tagline: 'A translucent blue shimmer, flickering between reality and echoes of the unseen.',
    weapon: 'Greataxe',
    fightingStyle: { name: 'Ono', description: 'Greataxe strikes enhanced by summoned spectral allies.' },
    symbol: 'Vertical infinity loop (lemniscate)',
    color: 'Pale blue, spectral silver, ghostly cyan',
    texture: 'Ethereal, whispery, intangible',
    scent: 'Faint incense, memory-laden air',
    movement: 'Drifting, lingering, phasing in and out',
    density: null,
    abilities: [
      { name: 'Summon', description: 'Calls forth spectral allies for assistance.' },
      { name: 'Boost', description: 'Temporarily enhances spectral allies’ strength.' },
      { name: 'Teleport', description: 'Repositions self or spectral allies.' },
    ],
    rival: 'electric',
    allies: [],
    result: { label: 'Inner strength', text: 'Your willpower outlasts everyone else’s in the room.' },
  },
  {
    slug: 'earth',
    name: 'Earth',
    month: 6,
    polarity: 'Neutral',
    transition: 'Yang to Yin Transition',
    theme: 'Foundation, resilience, balance',
    tagline: 'Deep ochre force presses and rumbles, the immutable weight of mountains and shifting land.',
    weapon: 'Unarmed',
    fightingStyle: { name: 'Hung Gar', description: 'Heavy, grounded strikes with iron rings.' },
    symbol: 'Square with four inner lines, parallel to each side',
    color: 'Rich brown, dark gold, mineral gray',
    texture: 'Rough, solid, layered',
    scent: 'Earthy, cut grass, deep soil',
    movement: 'Slow but forceful, unyielding, seismic',
    density: null,
    abilities: [
      { name: 'Pull', description: 'Draws enemies or objects toward the Psypher.' },
      { name: 'Fortify', description: 'Increases physical resilience.' },
      { name: 'Grounding', description: 'Prevents forced movement.' },
    ],
    rival: 'air',
    allies: [],
    result: { label: 'Structural resilience', text: 'You are the thing that doesn’t move when everything else does.' },
  },
  {
    slug: 'poison',
    name: 'Poison',
    month: 7,
    polarity: 'Yin',
    transition: null,
    theme: 'Decay, corruption, subversion',
    tagline: 'Sickly green vapors coil and slither, corrupting flesh and air with slow, creeping decay.',
    weapon: 'Dual blades',
    fightingStyle: { name: 'Daisho', description: 'Dual-blade strikes for fluid, venomous assaults.' },
    symbol: 'Closed spiral connecting two concentric circles',
    color: 'Toxic green, iridescent yellow, deep emerald',
    texture: 'Viscous, clinging, bubbling',
    scent: 'Acrid, rotting sweetness, chemical tang',
    movement: 'Oozing, creeping, spreading in waves',
    density: null,
    abilities: [
      { name: 'Infect', description: 'Introduces debilitating toxins into enemies.' },
      { name: 'Decay', description: 'Gradually saps enemy stamina.' },
      { name: 'Critical', description: 'Increases the potency of attacks.' },
    ],
    rival: 'blood',
    allies: [],
    result: { label: 'Subtle influence', text: 'You shape outcomes quietly, from underneath.' },
  },
  {
    slug: 'time',
    name: 'Time',
    month: 8,
    polarity: 'Yin',
    transition: null,
    theme: 'Destiny, entropy, patience',
    tagline: 'A silver haze ripples and distorts, threading past and future in an ever-shifting veil.',
    weapon: 'Rapier',
    fightingStyle: { name: 'Fencing', description: 'Rapier combat for precise, time-altering strikes.' },
    symbol: 'Symmetrical hourglass with smooth curves within a circle',
    color: 'Pale silver, dusk purple, iridescent gray',
    texture: 'Misty, undulating, intangible',
    scent: 'Faint petrichor, aged parchment, static charge',
    movement: 'Fluid yet fragmented, bending, layering',
    density: null,
    abilities: [
      { name: 'Refresh', description: 'Rewinds or resets stamina, cooldowns, or recent harm.' },
      { name: 'Haste', description: 'Enhances speed and reflexes for self or allies.' },
      { name: 'Slow', description: 'Reduces enemy movement and reaction time.' },
    ],
    rival: 'space',
    allies: [],
    result: { label: 'Long-view strategy', text: 'You’re already three moves past where everyone else is standing.' },
  },
  {
    slug: 'ice',
    name: 'Ice',
    month: 9,
    polarity: 'Yin',
    transition: null,
    theme: 'Stillness, inevitability, endurance',
    tagline: 'Frigid cyan glacial sheets expand, freezing the air and fracturing reality in crystalline stillness.',
    weapon: 'Spear',
    fightingStyle: { name: 'Sōjutsu', description: 'Precise spear thrusts to slow and silence enemies.' },
    symbol: 'Diamond shape with clean intersections and four inner facets',
    color: 'Frosty blue, icy white, deep cyan',
    texture: 'Brittle, smooth, glassy',
    scent: 'Cold air, winter frost, untouched snow',
    movement: 'Slow spreading, shattering, creeping',
    density: null,
    abilities: [
      { name: 'Silence', description: 'Disrupts enemy Psyphernetic powers.' },
      { name: 'Slow', description: 'Reduces enemy speed and reaction time.' },
      { name: 'Suppress', description: 'Dampens enemy effectiveness.' },
    ],
    rival: 'fire',
    allies: [],
    result: { label: 'Calculated endurance', text: 'You outlast, not outburn.' },
  },
  {
    slug: 'dark',
    name: 'Dark',
    month: 10,
    polarity: 'Yin',
    transition: null,
    theme: 'Obfuscation, fear, revelation',
    tagline: 'A shifting abyss of ink-black tendrils, devouring light in its silent, creeping depths.',
    weapon: 'Sickle and chain',
    fightingStyle: { name: 'Kusarigama', description: 'Sickle and chain combat for entanglement and precision.' },
    symbol: 'Solid open eye with a centered pupil',
    color: 'Pure black, void-like, deep violet undertones',
    texture: 'Thick, oily, shadowy',
    scent: 'Damp stone (petrichor), cold night air',
    movement: 'Curling, dissolving, slithering',
    density: 'Dense but fluid, shape-adapting',
    abilities: [
      { name: 'Cloak', description: 'Grants temporary invisibility.' },
      { name: 'Suppress', description: 'Dampens enemy abilities.' },
      { name: 'Decay', description: 'Slowly erodes an enemy’s strength.' },
    ],
    rival: 'light',
    allies: [],
    result: { label: 'Visionary detachment', text: 'You see what’s hidden because you never stopped looking.' },
  },
  {
    slug: 'electric',
    name: 'Electric',
    month: 11,
    polarity: 'Yin',
    transition: null,
    theme: 'Unrest, unpredictability, revolution',
    tagline: 'Neon arcs of lightning flicker and crackle, striking unpredictably through the void.',
    weapon: 'Greatsword',
    fightingStyle: { name: 'Ōdachi', description: 'High-speed claymore strikes for overwhelming force.' },
    symbol: 'Lightning bolt emerging from an inner circle',
    color: 'Bright electric blue, ultraviolet, cyan',
    texture: 'Jagged, pulsing, raw',
    scent: 'Burnt air, metallic',
    movement: 'Unstable, rapid, snapping',
    density: null,
    abilities: [
      { name: 'Pierce', description: 'Unleashes high-voltage attacks that cut through defenses.' },
      { name: 'Haste', description: 'Enhances movement speed and reaction time.' },
      { name: 'Critical', description: 'Amplifies the damage of precise strikes.' },
    ],
    rival: 'spirit',
    allies: [],
    result: { label: 'Unpredictable innovation', text: 'Rules are a starting point, not a boundary.' },
  },
  {
    slug: 'air',
    name: 'Air',
    month: 12,
    polarity: 'Neutral',
    transition: 'Yin to Yang Transition',
    theme: 'Freedom, change, renewal',
    tagline: 'A pale silver current rushes unseen, shifting between a gentle whisper and a violent tempest.',
    weapon: 'Staff',
    fightingStyle: { name: 'Bōjutsu', description: 'Staff combat for swift, unpredictable strikes.' },
    symbol: 'Three parallel waves that flow horizontally',
    color: 'Soft silver, pale blue, sky white',
    texture: 'Wispy, flowing, shifting',
    scent: 'Crisp air, fresh wind, sea breeze',
    movement: 'Swirling, rushing, drifting',
    density: null,
    abilities: [
      { name: 'Push', description: 'Creates powerful gusts to repel enemies.' },
      { name: 'Knockdown', description: 'Forces enemies off balance.' },
      { name: 'Launch', description: 'Sends enemies into vulnerable positions.' },
    ],
    rival: 'earth',
    allies: [],
    result: { label: 'Adaptable freedom', text: 'You belong to no fixed shape, and that’s the point.' },
  },
];

export const AFFINITY_PAIRS: readonly AffinityPair[] = [
  {
    first: 'light',
    second: 'dark',
    text: 'The eternal struggle between revelation and suppression: Light illuminates truths while Dark thrives in secrecy and obscurity.',
  },
  {
    first: 'fire',
    second: 'ice',
    text: 'Passion against stillness: Fire fuels transformation and destruction, while Ice preserves, restricts and endures.',
  },
  {
    first: 'blood',
    second: 'poison',
    text: 'The tension between life and corruption: Blood is tied to vitality, sacrifice and resilience, Poison to slow decay, insidious influence and contamination.',
  },
  {
    first: 'time',
    second: 'space',
    text: 'Order against displacement: Time controls sequence, inevitability and patience, while Space governs expansion, redirection and the bending of perception.',
  },
  {
    first: 'spirit',
    second: 'electric',
    text: 'Flow against instinct: Spirit channels deep internal energy and wisdom, while Electric crackles with reactionary impulse, unpredictability and raw, untamed power.',
  },
  {
    first: 'earth',
    second: 'air',
    text: 'The two neutral affinities of the Yin-Yang structure. They stabilize the constellation so that no single affinity overwhelms it, and neither shares effects with allied affinities.',
  },
];

export function findAffinity(slug: string | undefined): Affinity | undefined {
  return AFFINITIES.find((affinity) => affinity.slug === slug);
}

export function getAffinity(slug: AffinitySlug): Affinity {
  const affinity = findAffinity(slug);
  if (!affinity) throw new Error(`Unknown affinity: ${slug}`);
  return affinity;
}

// The affinity of the lunar month `offset` places from this one, wrapping from month 12 to month 1.
export function neighbor(affinity: Affinity, offset: number): Affinity {
  return AFFINITIES[(affinity.month - 1 + offset + AFFINITIES.length) % AFFINITIES.length];
}

export function ordinal(month: number): string {
  const suffix = month === 1 ? 'st' : month === 2 ? 'nd' : month === 3 ? 'rd' : 'th';
  return `${month}${suffix}`;
}
