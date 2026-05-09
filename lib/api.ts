import type { Card, CardApiDto, CardsApiResponse } from "@/types/cards";

const CARDS_ENDPOINT = "https://back.hodleague.com/api/cards?rarity=common";

function mapCard(dto: CardApiDto): Card {
  return {
    id: dto.card_id,
    symbol: dto.token_symbol,
    name: dto.token_name,
    imageUrl: dto.token_image_url,
    renderedImageUrl: dto.rendered_image_url,
    weight: dto.token_weight,
    rarityName: dto.rarity_name,
    rarityColor: dto.rarity_color,
  };
}

export async function fetchCommonCards(): Promise<Card[]> {
  const response = await fetch(CARDS_ENDPOINT, {
    headers: { accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Cards API failed: ${response.status}`);
  }

  const payload = (await response.json()) as CardsApiResponse;
  if (!payload.cards?.length) {
    throw new Error("Cards API returned no cards");
  }

  return payload.cards.map(mapCard);
}
