import { GameClient } from "@/components/GameClient";
import { fetchCommonCards } from "@/lib/api";
import { pickAiProfile } from "@/lib/game/ai";
import { buildDraftOffer } from "@/lib/game/draft";

async function getPageData(): Promise<{
  error: string | null;
  cards: Awaited<ReturnType<typeof fetchCommonCards>> | null;
}> {
  try {
    const cards = await fetchCommonCards();
    return { error: null, cards };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { error: message, cards: null };
  }
}

export default async function Home() {
  const { cards, error } = await getPageData();

  if (error || !cards) {
    return (
      <main className="container">
        <section className="panel">
          <h2>Failed to load cards</h2>
          <p className="muted">{error ?? "No cards received"}</p>
        </section>
      </main>
    );
  }

  let initialOffer;
  try {
    initialOffer = buildDraftOffer(cards, new Set());
  } catch {
    return (
      <main className="container">
        <section className="panel">
          <h2>Draft setup failed</h2>
          <p className="muted">
            Cannot build a legal first pick offer from the card pool. Try reloading.
          </p>
        </section>
      </main>
    );
  }

  const initialAiProfile = pickAiProfile();

  return (
    <GameClient cards={cards} initialOffer={initialOffer} initialAiProfile={initialAiProfile} />
  );
}
