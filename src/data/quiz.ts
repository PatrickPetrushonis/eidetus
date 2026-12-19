// The affinity quiz: six questions of four answers, and the scoring. Each answer names one affinity.
// It scores that affinity 3, the affinity of the lunar month before it 2 and the affinity of the
// lunar month after it 1. The quiz text and its scoring are supplementary material, not series canon.

import { AFFINITIES, neighbor } from './affinities';
import type { AffinitySlug } from './affinities';

export interface QuizOption {
  text: string;
  affinity: AffinitySlug;
}

export interface QuizQuestion {
  prompt: string;
  options: readonly QuizOption[];
}

export interface QuizResult {
  totals: Record<AffinitySlug, number>;
  primary: AffinitySlug;
  secondary: AffinitySlug;
  hybrid: boolean;
}

export const QUIZ_NOTE =
  'This quiz’s trait interpretations and scoring mechanics are original supplementary material, not confirmed series canon.';

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    prompt: 'How do you naturally approach problem-solving?',
    options: [
      { text: 'Through sheer force, eliminating obstacles head-on.', affinity: 'blood' },
      { text: 'Through restless momentum: I’d rather move than plan.', affinity: 'space' },
      { text: 'Through instinct and intensity, acting before I overthink it.', affinity: 'fire' },
      { text: 'Through clarity: I want to see the truth of the problem first.', affinity: 'light' },
    ],
  },
  {
    prompt: 'What drives your ambitions?',
    options: [
      { text: 'Mastering myself before I try to master anything else.', affinity: 'spirit' },
      { text: 'Building something that lasts, brick by brick, no shortcuts.', affinity: 'earth' },
      { text: 'Getting what I want without anyone noticing how.', affinity: 'poison' },
      { text: 'Playing the long game: I can wait years if the payoff is right.', affinity: 'time' },
    ],
  },
  {
    prompt: 'How do you build relationships?',
    options: [
      { text: 'Slowly, and on my own terms: trust has to be earned twice.', affinity: 'ice' },
      { text: 'Through quiet leverage: I know what people want before they do.', affinity: 'dark' },
      { text: 'Fast and intensely: then I move on just as fast.', affinity: 'electric' },
      { text: 'Loosely: I’d rather stay unattached and see where the wind takes me.', affinity: 'air' },
    ],
  },
  {
    prompt: 'You’re in a desperate situation with seconds to react. What do you do?',
    options: [
      { text: 'Charge straight through it: hesitation is what gets people killed.', affinity: 'blood' },
      { text: 'Trust the moment and improvise: plans fall apart under pressure anyway.', affinity: 'space' },
      { text: 'Burn hot and decisive, even if it’s messy.', affinity: 'fire' },
      { text: 'Take command and give everyone a direction to move in.', affinity: 'light' },
    ],
  },
  {
    prompt: 'You’ve just been betrayed. How do you react?',
    options: [
      { text: 'Go quiet and steady myself before I do anything at all.', affinity: 'spirit' },
      { text: 'Absorb it, recalibrate, and keep standing: nothing moves me off course.', affinity: 'earth' },
      { text: 'Say nothing, and let them wonder how much I already know.', affinity: 'poison' },
      { text: 'File it away. I’ll settle it when the timing actually favors me.', affinity: 'time' },
    ],
  },
  {
    prompt: 'What environment makes you feel most powerful?',
    options: [
      { text: 'Somewhere cold and still, where I can think without interference.', affinity: 'ice' },
      { text: 'Somewhere hidden, where I control what other people can and can’t see.', affinity: 'dark' },
      { text: 'Somewhere chaotic, crackling with energy I can bend to my will.', affinity: 'electric' },
      { text: 'Somewhere open, with nothing overhead and nowhere I have to be.', affinity: 'air' },
    ],
  },
];

// Points for the affinities one lunar month before and after the answer's own.
const BEFORE_POINTS = 2;
const AFTER_POINTS = 1;
const OWN_POINTS = 3;

// A top two within this many points is a hybrid; a wider gap is one dominant affinity.
const HYBRID_GAP = 2;

// choices holds the index of the chosen option for each question, in order. Equal totals rank in
// calendar order, so one set of answers always gives one result.
export function scoreQuiz(choices: readonly number[]): QuizResult {
  const totals = Object.fromEntries(
    AFFINITIES.map((affinity) => [affinity.slug, 0]),
  ) as Record<AffinitySlug, number>;

  QUIZ_QUESTIONS.forEach((question, index) => {
    const chosen = AFFINITIES.find(
      (affinity) => affinity.slug === question.options[choices[index]].affinity,
    );
    if (!chosen) return;
    totals[chosen.slug] += OWN_POINTS;
    totals[neighbor(chosen, -1).slug] += BEFORE_POINTS;
    totals[neighbor(chosen, 1).slug] += AFTER_POINTS;
  });

  const ranked = [...AFFINITIES].sort(
    (a, b) => totals[b.slug] - totals[a.slug] || a.month - b.month,
  );
  const primary = ranked[0].slug;
  const secondary = ranked[1].slug;
  return {
    totals,
    primary,
    secondary,
    hybrid: totals[primary] - totals[secondary] <= HYBRID_GAP,
  };
}
