import type { Card } from "@/types/cards";
import type { BattleResult, BattleRoundResult } from "@/types/game";

const ONE_BEATS_TEN_LOW = 1;
const ONE_BEATS_TEN_HIGH = 10;

function roundResult(playerCard: Card, aiCard: Card, position: number): BattleRoundResult {
  const pw = playerCard.weight;
  const aw = aiCard.weight;

  if (
    (pw === ONE_BEATS_TEN_LOW && aw === ONE_BEATS_TEN_HIGH) ||
    (pw === ONE_BEATS_TEN_HIGH && aw === ONE_BEATS_TEN_LOW)
  ) {
    const playerWins = pw === ONE_BEATS_TEN_LOW && aw === ONE_BEATS_TEN_HIGH;
    return {
      position,
      playerCard,
      aiCard,
      playerPoints: playerWins ? 1 : 0,
      aiPoints: playerWins ? 0 : 1,
      winner: playerWins ? "player" : "ai",
    };
  }

  if (pw > aw) {
    return {
      position,
      playerCard,
      aiCard,
      playerPoints: 1,
      aiPoints: 0,
      winner: "player",
    };
  }

  if (pw < aw) {
    return {
      position,
      playerCard,
      aiCard,
      playerPoints: 0,
      aiPoints: 1,
      winner: "ai",
    };
  }

  return {
    position,
    playerCard,
    aiCard,
    playerPoints: 0.5,
    aiPoints: 0.5,
    winner: "draw",
  };
}

export function resolveBattle(playerOrder: Card[], aiOrder: Card[]): BattleResult {
  const rounds: BattleRoundResult[] = playerOrder.map((playerCard, index) =>
    roundResult(playerCard, aiOrder[index], index + 1),
  );

  const playerScore = rounds.reduce((sum, round) => sum + round.playerPoints, 0);
  const aiScore = rounds.reduce((sum, round) => sum + round.aiPoints, 0);
  const winner =
    playerScore === aiScore ? "draw" : playerScore > aiScore ? "player" : "ai";

  return {
    rounds,
    playerScore,
    aiScore,
    winner,
  };
}
