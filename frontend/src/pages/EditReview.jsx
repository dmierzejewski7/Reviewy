import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";

function EditReview() {
  const { review_id } = useParams();
  const [ review, setReview ] = useState(null);

    useEffect(() => {
      async function getReviewById() {
        try {
          const url = `http://localhost:8000/api/reviews/${review_id}`
          const response = await fetch(url);
          if(!response.ok) throw new Error("Failed to fetch review");
          const data = await response.json();
          setReview(data);

        } catch (err) {
          console.error(err);
        }
      }
      getReviewById();
      console.log(review);
    }, [review_id])

  return (
    <>
        {review_id}
    </>
  )
}

export default EditReview
