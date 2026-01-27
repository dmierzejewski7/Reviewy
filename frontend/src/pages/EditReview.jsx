import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import StarRating from "../components/StarRating";

function EditReview() {
  const navigate = useNavigate()
  const { review_id } = useParams();
  const [review, setReview] = useState(null);
  const [game_title, setGameTitle] = useState(null);

  useEffect(() => {
    async function getEditReviewData() {
      try {
        let url = `http://localhost:8000/api/reviews/${review_id}`
        let response = await fetch(url)
        if (!response.ok) throw new Error("Failed to fetch review")
        let data = await response.json()
        setReview(data);

        url = `http://localhost:8000/api/game/${data.game_id}`
        response = await fetch(url)
        if(!response.ok) throw new Error("Unable to fetch game data")
        data = await response.json()
        setGameTitle(data.name)
      } catch (err) {
        console.error(err)
      }
    }

    getEditReviewData()
  }, [review_id]);

  async function putReview() {
    try {
      const url = `http://localhost:8000/api/reviews/${review_id}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rating: review.rating,
          description: review.description,
        }),
      });
      if (!response.ok) throw new Error("Unable to make put request");
      navigate("/")
    } catch (error) {
      console.error(error);
    }
  }

  function setDescription(e) {
    setReview({ ...review, description: e.target.value });
  }

  return (
    <>
      <Link to="/">
        <button>Back</button>
      </Link>
      {review == null && <div>Failed to fetch review</div>}
      {review != null && (
        <div>
          <h3>Editing: {game_title}</h3>
          <h3>Rating:</h3>
          <StarRating
            value={review.rating}
            onChange={(rating) => setReview({ ...review, rating })}
          />
          <div>
            <h3>Review:</h3>
            <textarea
              name="review"
              id="review"
              defaultValue={review.description}
              onChange={setDescription}
              maxLength="255"
            ></textarea>
          </div>
          <button onClick={putReview}>Submit</button>
        </div>
      )}
    </>
  );
}

export default EditReview;
