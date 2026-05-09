import type { Card } from "@/types/cards";
import type { AiProfile } from "@/types/game";
import { DRAFT_ROUNDS } from "@/types/game";
import { isPickFeasible } from "@/lib/game/draft";

function randomOf<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function pickAiProfile(): AiProfile {
  const profiles: AiProfile[] = ["aggro", "balanced", "sandbag", "trickster"];
  return randomOf(profiles);
}

function chooseAiCard(feasible: Card[], profile: AiProfile): Card {
  switch (profile) {
    case "aggro":
      return [...feasible].sort((a, b) => b.weight - a.weight || a.id - b.id)[0];
    case "sandbag":
      return [...feasible].sort((a, b) => a.weight - b.weight || a.id - b.id)[0];
    case "balanced": {
      const sorted = [...feasible].sort(
        (a, b) =>
          Math.abs(a.weight - 5) - Math.abs(b.weight - 5) || b.weight - a.weight || a.id - b.id,
      );
      return sorted[0];
    }
    case "trickster":
    default:
      return randomOf(feasible);
  }
}

/**
 * Drafts 5 cards for AI from the pool excluding `playerIds`, same feasibility rules as the player.
 * Order of picks is battle order (position 1 = first pick).
 */
export function draftAiDeck(
  allCards: Card[],
  profile: AiProfile,
  playerIds: ReadonlySet<number>,
): Card[] {
  const aiSelected: Card[] = [];

  for (let round = 0; round < DRAFT_ROUNDS; round += 1) {
    const available = allCards.filter(
      (card) => !playerIds.has(card.id) && !aiSelected.some((picked) => picked.id === card.id),
    );

    const feasible = available.filter((card) =>
      isPickFeasible(aiSelected, card, allCards, playerIds),
    );

    if (feasible.length === 0) {
      throw new Error("AI cannot complete a legal deck after your picks.");
    }

    aiSelected.push(chooseAiCard(feasible, profile));
  }

  return aiSelected;
}

export function getAiProfileLabel(profile: AiProfile): string {
  const labels: Record<AiProfile, string> = {
    aggro: "Aggro",
    balanced: "Balanced",
    sandbag: "Sandbag",
    trickster: "Trickster",
  };
  return labels[profile];
}
