"use client";

import { useMemo, useState } from "react";
import { BattleArena } from "@/components/BattleArena";
import { DraftBoard } from "@/components/DraftBoard";
import { ResultPanel } from "@/components/ResultPanel";
import { draftAiDeck, getAiProfileLabel, pickAiProfile } from "@/lib/game/ai";
import { resolveBattle } from "@/lib/game/battle";
import { buildDraftOffer, canPickCard, isDraftComplete } from "@/lib/game/draft";
import type { Card } from "@/types/cards";
import type { AiProfile, BattleResult, Phase } from "@/types/game";
import { MAX_TOTAL_WEIGHT } from "@/types/game";

interface GameClientProps {
  cards: Card[];
  initialOffer: Card[];
  initialAiProfile: AiProfile;
}

export function GameClient({ cards, initialOffer, initialAiProfile }: GameClientProps) {
  const [offer, setOffer] = useState<Card[]>(initialOffer);
  const [playerDeck, setPlayerDeck] = useState<Card[]>([]);
  const [phase, setPhase] = useState<Phase>("draft");
  const [aiProfile, setAiProfile] = useState<AiProfile>(initialAiProfile);
  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);
  const [draftError, setDraftError] = useState<string | null>(null);

  const playerWeight = useMemo(
    () => playerDeck.reduce((sum, card) => sum + card.weight, 0),
    [playerDeck],
  );

  const safeBuildOffer = (selectedIds: Set<number>): Card[] | null => {
    try {
      return buildDraftOffer(cards, selectedIds);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Draft offer failed.";
      setDraftError(message);
      return null;
    }
  };

  const resetGame = () => {
    setPlayerDeck([]);
    setBattleResult(null);
    setDraftError(null);
    setPhase("draft");
    setAiProfile(pickAiProfile());
    const next = safeBuildOffer(new Set());
    if (next) {
      setOffer(next);
    }
  };

  const handlePick = (card: Card) => {
    if (!canPickCard(playerDeck, card, cards)) {
      return;
    }

    const nextDeck = [...playerDeck, card];
    setPlayerDeck(nextDeck);

    if (isDraftComplete(nextDeck)) {
      try {
        const aiDeck = draftAiDeck(cards, aiProfile, new Set(nextDeck.map((item) => item.id)));
        const result = resolveBattle(nextDeck, aiDeck);
        setDraftError(null);
        setBattleResult(result);
        setPhase("battle");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Battle setup failed.";
        setDraftError(message);
      }
      return;
    }

    const nextOffer = safeBuildOffer(new Set(nextDeck.map((item) => item.id)));
    if (nextOffer) {
      setOffer(nextOffer);
    }
  };

  const handleBattleEnd = () => {
    setPhase("result");
  };

  return (
    <main className={`container${phase === "battle" ? " phase-battle" : ""}`}>
      <header className="hero">
        <h1>HODLeague 1v1 Demo</h1>
        <p>
          Draft 5 cards under total weight {MAX_TOTAL_WEIGHT}. Battle order = pick order. Weight 1 beats
          weight 10 only.
        </p>
        <div className="meta-line">
          <span>Current phase: {phase.toUpperCase()}</span>
          <span>Deck weight: {playerWeight}</span>
          <span>AI profile: {getAiProfileLabel(aiProfile)}</span>
        </div>
      </header>

      {phase === "draft" && draftError && (
        <section className="draft-section">
          <p className="muted">{draftError}</p>
        </section>
      )}

      {phase === "draft" && (
        <DraftBoard
          round={playerDeck.length + 1}
          offer={offer}
          canPick={(pick) => canPickCard(playerDeck, pick, cards)}
          onPick={handlePick}
        />
      )}

      {phase === "battle" && battleResult && (
        <BattleArena
          result={battleResult}
          aiLabel={getAiProfileLabel(aiProfile)}
          onBattleEnd={handleBattleEnd}
        />
      )}

      {phase === "result" && battleResult && (
        <ResultPanel
          result={battleResult}
          aiLabel={getAiProfileLabel(aiProfile)}
          onRestart={resetGame}
        />
      )}
    </main>
  );
}
