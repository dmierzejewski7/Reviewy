function DeleteReview({ review_id, reviews, setReviews }) {
  function removeReview() {
    console.log(reviews);
    const updatedReviews = reviews.filter(
      (review) => review.review_id !== review_id,
    );
    setReviews(updatedReviews);
  }

  async function handleDelete() {
    try {
      const url = `http://localhost:8000/api/reviews/${review_id}`;
      const response = await fetch(url, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Deletion failed");
      }
      console.log("Deleted review", review_id);
      removeReview();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="w-10 h-10 bg-red-600 hover:bg-red-500 text-white rounded-xl font-semibold m-1 flex items-center justify-center"
      title="Delete review"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 7h12M9 7V5h6v2m-7 0v12m4-12v12m4-12v12M5 7h14l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 7z"
        />
      </svg>
    </button>
  );
}

export default DeleteReview;
