"use client";

import Image from "next/image";
import type { DragEventHandler } from "react";
import type { Card } from "@/types/cards";

interface CardTileProps {
  card: Card;
  disabled?: boolean;
  reveal?: boolean;
  /** Battle layout: fixed aspect frame + fill image + object-fit contain (no crop). */
  fitContain?: boolean;
  draggable?: boolean;
  onDragStart?: DragEventHandler<HTMLDivElement>;
  onDragOver?: DragEventHandler<HTMLDivElement>;
  onDrop?: DragEventHandler<HTMLDivElement>;
  onClick?: () => void;
}

export function CardTile({
  card,
  disabled = false,
  reveal = true,
  fitContain = false,
  draggable = false,
  onDragStart,
  onDragOver,
  onDrop,
  onClick,
}: CardTileProps) {
  return (
    <div
      className="card-tile-wrap"
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {reveal ? (
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          className={["card-tile", fitContain ? "card-tile--contain" : ""].filter(Boolean).join(" ")}
        >
          {fitContain ? (
            <span className="battle-card-frame">
              <Image
                fill
                src={card.renderedImageUrl}
                alt={`${card.symbol} card`}
                sizes="(max-width: 768px) 28vw, 160px"
                className="battle-card-image"
              />
            </span>
          ) : (
            <Image
              src={card.renderedImageUrl}
              alt={`${card.symbol} card`}
              width={320}
              height={450}
              sizes="(max-width: 768px) 42vw, 320px"
              className="card-image"
              style={{ width: "100%", height: "auto" }}
            />
          )}
        </button>
      ) : fitContain ? (
        <div className="card-tile battle-card-frame battle-card-frame--placeholder">?</div>
      ) : (
        <div className="card-tile card-hidden">?</div>
      )}
    </div>
  );
}
