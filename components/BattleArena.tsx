"use client";

import { useEffect, useMemo, useState } from "react";
import type { BattleResult } from "@/types/game";
import { CardTile } from "@/components/CardTile";

interface BattleArenaProps {
  result: BattleResult;
  aiLabel: string;
  onBattleEnd: () => void;
}

export function BattleArena({ result, aiLabel, onBattleEnd }: BattleArenaProps) {
  const [visibleRounds, setVisibleRounds] = useState(0);

  useEffect(() => {
    if (visibleRounds >= result.rounds.length) {
      const timeout = window.setTimeout(onBattleEnd, 1200);
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setVisibleRounds((value) => value + 1);
    }, 1300);

    return () => window.clearTimeout(timeout);
  }, [onBattleEnd, result.rounds.length, visibleRounds]);

  const liveScore = useMemo(() => {
    return result.rounds.slice(0, visibleRounds).reduce(
      (acc, round) => {
        acc.player += round.playerPoints;
        acc.ai += round.aiPoints;
        return acc;
      },
      { player: 0, ai: 0 },
    );
  }, [result.rounds, visibleRounds]);

  const latestRound = visibleRounds > 0 ? result.rounds[visibleRounds - 1] : null;

  const roundLabel = (round: (typeof result.rounds)[0]): string => {
    const pw = round.playerCard.weight;
    const aw = round.aiCard.weight;
    const oneBeatsTen =
      (pw === 1 && aw === 10) || (pw === 10 && aw === 1);

    if (round.winner === "draw") {
      return "Draw (+0.5 / +0.5)";
    }
    if (oneBeatsTen) {
      return round.winner === "player"
        ? "You win — 1 beats 10 (+1)"
        : "AI wins — 1 beats 10 (+1)";
    }
    return round.winner === "player"
      ? "You win this round (+1)"
      : "AI wins this round (+1)";
  };

  return (
    <section className="panel battle-root">
      <h2>Auto Battle</h2>
      <p className="muted">Enemy style: {aiLabel}</p>
      <div className="scoreline">
        <span>You: {liveScore.player}</span>
        <span>AI: {liveScore.ai}</span>
      </div>

      {latestRound && (
        <div className="battle-rounds battle-rounds--inline">
          <article className="battle-row revealed">
            <header>Round {latestRound.position}</header>
            <p className={`round-outcome ${latestRound.winner}`}>{roundLabel(latestRound)}</p>
          </article>
        </div>
      )}

      <div className="battle-board">
        <div className="battle-row-title">Opponent Deck (top)</div>
        <div className="battle-lane">
          {result.rounds.map((round, idx) => (
            <div
              key={`ai-${round.position}`}
              className={[
                "battle-slot",
                idx === visibleRounds - 1 ? "battle-slot--pulse" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <CardTile card={round.aiCard} reveal={idx < visibleRounds} fitContain />
            </div>
          ))}
        </div>

        <div className="battle-center">
          <span>Round {Math.min(visibleRounds + 1, result.rounds.length)} / {result.rounds.length}</span>
          <span className="versus">VS</span>
        </div>

        <div className="battle-lane">
          {result.rounds.map((round, idx) => (
            <div
              key={`player-${round.position}`}
              className={[
                "battle-slot",
                idx === visibleRounds - 1 ? "battle-slot--pulse" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <CardTile card={round.playerCard} reveal fitContain />
            </div>
          ))}
        </div>
        <div className="battle-row-title">Your Deck (bottom)</div>
      </div>
    </section>
  );
}
