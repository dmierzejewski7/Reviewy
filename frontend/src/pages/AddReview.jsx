import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import StarRating from "../components/StarRating";
import Review from "../components/Review";

function AddReview() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [results, setResults] = useState(null);
  const [debounceSearch, setDebounceSearch] = useState();
  const [review, setReview] = useState(null);

  async function searchGames() {
    try {
      const response = await fetch(
        `http://localhost:8000/api/games?search_query=${search}`,
      );
      if (!response.ok) throw new Error("Failed to search games");

      const data = await response.json();

      setResults(data.filter(function callback(game, index) {
        if(index < 8)
          return game
      }));
    } catch (err) {
      console.error(err);
      setResults(null);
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
          custom_background_image: review.custom_background_image
        }),
      });
      if (!response.ok) throw new Error("Unable to make post request");

      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if(search == "") return
    const searchHandler = setTimeout(() => {
      setDebounceSearch(searchGames)
    }, 1000)

    return () => {
      clearTimeout(searchHandler)
    }
  }, [search])

  return (
    <>
      <h1
        className="bg-purple-900/90 rounded-md inline-block p-2 mt-5 font-bold text-white text-3xl"
      >Add New Review</h1>
      <br />

      {!review &&
      <div>
        <label
          htmlFor="gameSearchBar"
          className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 m-2 font-semibold text-xl"
        >Title</label>
        <input
          type="text"
          placeholder="Select a game title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          id="gameSearchBar"
          className="bg-purple-100/70 rounded-xl inline-block p-2 mt-5 text-xl"
        />
      </div>
      }

      {results && results.length === 0 && <div>No Games Found</div>}
      {results && results.length > 0 && (
        <div>
          <h3
            className="bg-purple-100/70 rounded-md inline-block p-2 mt-2 text-lg"
          >Select a game:</h3>
          {results.map((g) => (
            <div key={g.game_id}>
              <button
                onClick={() => {
                  setReview({
                    game_id: g.game_id,
                    rating: 0,
                    description: "",
                    date_posted: null,
                    custom_background_image: ""
                  })
                  setSearch("")
                  setResults(null)
                }}
                className="bg-blue-900/70 hover:bg-blue-500 rounded-md inline-block p-2 mt-1 font-semibold text-white text-sm"
              >{g.name}</button>
            </div>
          ))}
        </div>
      )}
      {results==null && search!="" && <h1
        className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 text-xl"
      >Loading...</h1>}
      {review &&
      <>
        <button
          onClick={() => {
            setReview(null)
            setResults(null)
          }}
          className="bg-blue-900/70 hover:bg-blue-500 rounded-md inline-block p-2 mt-5 font-semibold text-white text-sm"
        >Select a different game</button>
        <br />
        <h2
          className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 text-xl mb-4"
        >Click on the rating or description to edit your review</h2>
        <Review review={review} setReview={setReview} mode="edit"></Review>
        <div className="flex justify-end mr-12">
          <button
            onClick={postReview}
            className="bg-blue-900/90 hover:bg-blue-500 rounded-md inline-block p-2 font-semibold text-white text-xl mt-4"
          >Submit</button>
        </div>
      </>
      }
    </>
  );
}

export default AddReview;
