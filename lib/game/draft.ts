import type { Card } from "@/types/cards";
import { DRAFT_ROUNDS, MAX_TOTAL_WEIGHT, OFFER_SIZE } from "@/types/game";

function shuffle<T>(items: T[]): T[] {
  const cloned = [...items];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
}

export function totalWeight(cards: Card[]): number {
  return cards.reduce((sum, card) => sum + card.weight, 0);
}

/**
 * True iff there exist `count` distinct cards in `pool` whose total weight <= `maxTotal`.
 * Uses the greedy minimum: sum of `count` smallest weights.
 */
export function canCompleteFromPool(pool: Card[], count: number, maxTotal: number): boolean {
  if (count <= 0) {
    return true;
  }
  if (pool.length < count) {
    return false;
  }
  const weights = pool.map((card) => card.weight).sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < count; i += 1) {
    sum += weights[i];
  }
  return sum <= maxTotal;
}

/**
 * After picking `candidate`, checks whether the deck can still be completed from the pool.
 * `frozenIds` — IDs unavailable to this drafter (e.g. opponent's cards during AI draft).
 */
export function isPickFeasible(
  selected: Card[],
  candidate: Card,
  allCards: Card[],
  frozenIds: ReadonlySet<number> = new Set(),
): boolean {
  if (selected.some((card) => card.id === candidate.id)) {
    return false;
  }
  if (frozenIds.has(candidate.id)) {
    return false;
  }

  const newWeight = totalWeight(selected) + candidate.weight;
  if (newWeight > MAX_TOTAL_WEIGHT) {
    return false;
  }

  const remainingSlots = DRAFT_ROUNDS - selected.length - 1;
  if (remainingSlots < 0) {
    return false;
  }
  if (remainingSlots === 0) {
    return true;
  }

  const remainingPool = allCards.filter(
    (card) =>
      !selected.some((picked) => picked.id === card.id) &&
      card.id !== candidate.id &&
      !frozenIds.has(card.id),
  );

  const budget = MAX_TOTAL_WEIGHT - newWeight;
  return canCompleteFromPool(remainingPool, remainingSlots, budget);
}

export function canPickCard(
  selected: Card[],
  candidate: Card,
  allCards: Card[],
  frozenIds: ReadonlySet<number> = new Set(),
): boolean {
  return isPickFeasible(selected, candidate, allCards, frozenIds);
}

/**
 * Builds an offer of OFFER_SIZE distinct cards; every card must be legally pickable.
 * Throws if fewer than OFFER_SIZE feasible cards exist.
 */
export function buildDraftOffer(
  allCards: Card[],
  selectedIds: ReadonlySet<number>,
  frozenIds: ReadonlySet<number> = new Set(),
): Card[] {
  const selectedCards = allCards.filter((card) => selectedIds.has(card.id));
  const available = allCards.filter(
    (card) => !selectedIds.has(card.id) && !frozenIds.has(card.id),
  );

  const feasible = available.filter((card) =>
    isPickFeasible(selectedCards, card, allCards, frozenIds),
  );

  if (feasible.length < OFFER_SIZE) {
    throw new Error(
      `Draft offer impossible: need ${OFFER_SIZE} feasible picks, only ${feasible.length} available.`,
    );
  }

  return shuffle(feasible).slice(0, OFFER_SIZE);
}

export function isDraftComplete(cards: Card[]): boolean {
  return cards.length === DRAFT_ROUNDS;
}
