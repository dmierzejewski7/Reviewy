import { useEffect, useState } from "react";
import Review from "../components/Review";
import { Link } from "react-router-dom";

function Home({ query = "" }) {
  const [loading, setLoading] = useState(true);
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
        setLoading(false);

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
      {loading && (
        <h1 className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 text-xl">
          Loading...
        </h1>
      )}
      {filteredReviews != null && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {filteredReviews.map((review) => (
            <div key={review.review_id} className="aspect-16/9 w-full">
              <Review
                reviews={reviews}
                setReviews={setReviews}
                review={review}
                mode="display"
              />
            </div>
          ))}
        </div>
      )}
      {/* Loading */}
      {reviews === null && (
        <h1 className="font-mono tracking-widest uppercase text-2xl text-white">
          Loading…
        </h1>
      )}

      {/* Welcome / Empty State */}
      {reviews && reviews.length === 0 && (
        <div className="flex items-center justify-center min-h-[75vh]">
          <div className="bg-indigo-900/90 text-white rounded-3xl p-16 max-w-5xl text-center shadow-2xl">
            <h1
              className="
            font-mono
            text-5xl
            md:text-6xl
            tracking-widest
            uppercase
            whitespace-nowrap
            mb-10
          "
            >
              Welcome to Reviewy 🎮
            </h1>

            <p
              className="
            font-mono
            text-xl
            md:text-2xl
            tracking-wider
            uppercase
            text-indigo-100
            mb-6
          "
            >
              You haven’t reviewed any games yet
            </p>

            <p
              className="
            font-mono
            text-base
            md:text-lg
            tracking-wider
            uppercase
            text-indigo-200
            mb-12
          "
            >
              Start building your personal game review collection
            </p>

            <Link
              to="/AddReview"
              className="
              inline-block
              bg-yellow-400
              hover:bg-yellow-300
              text-indigo-900
              font-mono
              tracking-widest
              uppercase
              text-lg
              md:text-xl
              px-12
              py-4
              rounded-2xl
              transition
            "
            >
              Add Your First Review →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
