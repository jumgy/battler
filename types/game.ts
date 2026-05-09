import type { Card } from "@/types/cards";

export const DRAFT_ROUNDS = 5;
export const OFFER_SIZE = 5;
export const MAX_TOTAL_WEIGHT = 28;

export type Phase = "draft" | "battle" | "result";

export type AiProfile = "aggro" | "balanced" | "sandbag" | "trickster";

export interface DraftRound {
  round: number;
  options: Card[];
}

export interface BattleRoundResult {
  position: number;
  playerCard: Card;
  aiCard: Card;
  playerPoints: number;
  aiPoints: number;
  winner: "player" | "ai" | "draw";
}

export interface BattleResult {
  rounds: BattleRoundResult[];
  playerScore: number;
  aiScore: number;
  winner: "player" | "ai" | "draw";
}
