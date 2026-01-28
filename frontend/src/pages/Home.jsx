import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import Review from "../components/Review";

function Home() {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("http://localhost:8000/api/reviews");
        if (!response.ok) throw new Error("Unable to fetch review data");
        const data = await response.json();

        setReviews(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadReviews();
  }, []);

  return (
    <>
      {/* Add Review Button */}
      <Link
        className="bg-blue-600 border border-gray-300 border-t-2 rounded-xl p-3 text-gray-50 font-semibold"
        to={"/AddReview"}
      >
        <button>Add</button>
      </Link>
      {reviews == null && <h1>Loading page</h1>}
      {reviews != null &&
        reviews.map((review) => (
          <div key={review.review_id}>
            <Review
              reviews={reviews}
              setReviews={setReviews}
              review={review}
              mode="display"
            ></Review>
          </div>
        ))}
    </>
  );
}

export default Home;
