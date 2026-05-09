"use client";

import type { BattleResult } from "@/types/game";

interface ResultPanelProps {
  result: BattleResult;
  aiLabel: string;
  onRestart: () => void;
}

function getResultTitle(result: BattleResult): string {
  if (result.winner === "player") {
    return "Victory";
  }
  if (result.winner === "ai") {
    return "Defeat";
  }
  return "Draw";
}

export function ResultPanel({ result, aiLabel, onRestart }: ResultPanelProps) {
  return (
    <section className="panel result-panel">
      <h2>{getResultTitle(result)}</h2>
      <p className="muted">You played against {aiLabel} AI profile.</p>
      <p className="result-score">
        Final score: <strong>{result.playerScore}</strong> :{" "}
        <strong>{result.aiScore}</strong>
      </p>
      <button type="button" className="primary-btn" onClick={onRestart}>
        New Game
      </button>
    </section>
  );
}
