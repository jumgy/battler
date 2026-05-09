"use client";

import type { Card } from "@/types/cards";
import { DRAFT_ROUNDS, MAX_TOTAL_WEIGHT } from "@/types/game";
import { CardTile } from "@/components/CardTile";

interface DraftBoardProps {
  round: number;
  offer: Card[];
  canPick: (card: Card) => boolean;
  onPick: (card: Card) => void;
}

export function DraftBoard({
  round,
  offer,
  canPick,
  onPick,
}: DraftBoardProps) {
  return (
    <section className="draft-section">
      <h2>Draft Round {round} / {DRAFT_ROUNDS}</h2>
      <p>
        Pick 1 out of 5 cards. Total deck weight limit: {MAX_TOTAL_WEIGHT}.
      </p>

      <div className="offer-grid">
        {offer.map((card) => {
          const disabled = !canPick(card);
          return (
            <CardTile
              key={card.id}
              card={card}
              disabled={disabled}
              onClick={() => onPick(card)}
            />
          );
        })}
      </div>
    </section>
  );
}
