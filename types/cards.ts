export interface CardApiDto {
  card_id: number;
  token_symbol: string;
  token_name: string;
  token_image_url: string;
  token_weight: number;
  rarity_name: string;
  rarity_color: string;
  rarity_score_bonus: number;
  design_type: string;
  rendered_image_url: string;
  current_price: number | null;
  market_cap: number | null;
  tournament_change: number | null;
  calculated_score: number;
}

export interface CardsApiResponse {
  total: number;
  cards: CardApiDto[];
}

export interface Card {
  id: number;
  symbol: string;
  name: string;
  imageUrl: string;
  renderedImageUrl: string;
  weight: number;
  rarityName: string;
  rarityColor: string;
}
