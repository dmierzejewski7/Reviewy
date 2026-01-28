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
      <Link to="/">
        <button>Back</button>
      </Link>
      <h1>Add New Review</h1>

      {!review && 
      <div>
        <label htmlFor="gameSearchBar">Title: </label>
        <input
          type="text"
          placeholder="search game"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          id="gameSearchBar"
        />
      </div>
      }

      
      {results && results.length === 0 && <div>No Games Found</div>}
      {results && results.length > 0 && (
        <div>
          <h3>Select a game:</h3>
          {results.map((g) => (
            <div key={g.game_id}>
              <button onClick={() => {
                setReview({ 
                  game_id: g.game_id,
                  rating: 0,
                  description: "",
                  date_posted: null
                })
                setSearch("")
                setResults(null)
              }}>{g.name}</button>
            </div>
          ))}
        </div>
      )}
      {!results && <h1>loading</h1>}
      {review &&
      <>
        <button onClick={() => {
          setReview(null)
          setResults(null)
        }}>Want a different game?</button>
        <Review review={review} setReview={setReview} mode="edit"></Review>
        <button onClick={postReview}>Submit</button>
      </>
      }
    </>
  );
}

export default AddReview;
