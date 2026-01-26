import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import StarRating from "../components/StarRating";

function AddReview() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState(null);

  const [review, setReview] = useState({
    game_id: "",
    rating: 0,
    description: "",
  });

  async function searchGames() {
    try {
      const response = await fetch(
        `http://localhost:8000/api/games?search_query=${search}`,
      );
      if (!response.ok) throw new Error("Failed to search games");

      const data = await response.json();

      setResults(data);
    } catch (err) {
      console.error(err);
      setResults([]);
    }
  }

  async function postReview() {
    try {
      const url = `http://localhost:8000/api/reviews`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: Number(review.rating),
          description: review.description,
          game_id: Number(review.game_id),
        }),
      });

      if (!response.ok) throw new Error("Unable to make post request");

      const created = await response.json();
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  function pickGame(game) {
    setReview({ ...review, game_id: game.game_id });
  }

  function setDescription(e) {
    setReview({ ...review, description: e.target.value });
  }

  function setRating(e) {
    setReview({ ...review, rating: e.target.value });
  }

  return (
    <>
      <Link to="/">
        <button>Back</button>
      </Link>
      <input
        type="text"
        placeholder="search game"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={searchGames}>Search</button>

      <div>
        <StarRating
          value={review.rating}
          onChange={(rating) => setReview({ ...review, rating })}
        />

        <button onClick={searchGames}>Search</button>

        {results && results.length === 0 && <div>No Games Found</div>}
      </div>

      {results && results.length > 0 && (
        <div>
          <h3>Select a game:</h3>
          {results.map((g) => (
            <div key={g.game_id}>
              <button onClick={() => pickGame(g)}>{g.name}</button>
            </div>
          ))}
        </div>
      )}

      {review.game_id && (
        <div>
          <h3>Game: {review.game_id}</h3>

          <div>
            <h3>Rating:</h3>
            <input
              type="number"
              min="0"
              max="5"
              value={review.rating}
              onChange={setRating}
            />
          </div>

          <div>
            <h3>Review:</h3>
            <textarea value={review.description} onChange={setDescription} />
          </div>

          <button onClick={postReview}>Submit</button>
        </div>
      )}
    </>
  );
}

export default AddReview;
