import { useEffect, useState } from "react";
import Review from "../components/Review";

function Home({ query = "" }) {
  const [reviews, setReviews] = useState(null);
  const [gamesById, setGamesById] = useState({});

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("http://localhost:8000/api/reviews");
        if (!response.ok) throw new Error("Unable to fetch review data");
        const data = await response.json();
        setReviews(data);

        const uniqueGameIds = [...new Set(data.map((r) => r.game_id))];

        const entries = await Promise.all(
          uniqueGameIds.map(async (id) => {
            const res = await fetch(`http://localhost:8000/api/game/${id}`);
            if (!res.ok) return [id, null];
            const game = await res.json();
            return [id, game];
          }),
        );

        const map = {};
        for (const [id, game] of entries) {
          if (game) map[id] = game;
        }
        setGamesById(map);
      } catch (error) {
        console.error(error);
      }
    }

    loadReviews();
  }, []);

  const normalized = query.trim().toLowerCase();

  const filteredReviews =
    reviews?.filter((r) => {
      if (!normalized) return true;
      const title = gamesById[r.game_id]?.name?.toLowerCase() || "";
      return title.includes(normalized);
    }) ?? null;

  return (
    <>
      {reviews == null && <h1>Loading page</h1>}

      {filteredReviews != null &&
        filteredReviews.map((review) => (
          <div key={review.review_id}>
            <Review
              reviews={reviews}
              setReviews={setReviews}
              review={review}
              mode="display"
            />
          </div>
        ))}
    </>
  );
}

export default Home;
