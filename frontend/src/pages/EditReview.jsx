import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Review from "../components/Review"

function EditReview() {
  const navigate = useNavigate()
  const { review_id } = useParams();
  const [review, setReview] = useState(null);

  useEffect(() => {
    async function getEditReviewData() {
      try {
        let url = `http://localhost:8000/api/reviews/${review_id}`
        let response = await fetch(url)
        if (!response.ok) throw new Error("Failed to fetch review")
        let data = await response.json()
        setReview(data);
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
      <h1
        className="bg-purple-900/90 rounded-md inline-block p-2 mt-5 font-bold text-white text-3xl"
      >Edit Review</h1>
      <br />
      {review == null && <div
        className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 text-xl" 
      >Loading...</div>}
      {review != null && 
        <>
          <h2
            className="bg-purple-100/70 rounded-md inline-block p-2 mt-5 text-xl"
          >Click on the rating or description to edit your review</h2>
          <Review review={review} setReview={setReview} mode="edit"></Review>
          <div className="flex justify-end mr-12">
            <button
              onClick={putReview}
              className="bg-blue-900/90 hover:bg-blue-500 rounded-md inline-block p-2 font-semibold text-white text-xl"
            >Submit</button> 
          </div>
        </>
      }
    </>
  );
}

export default EditReview;
