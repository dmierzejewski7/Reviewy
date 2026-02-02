import { Link } from "react-router-dom";

function EditReviewButton({ review_id }) {
  return (
    <Link
      to={`/${review_id}/EditReview`}
      className="w-10 h-10 bg-yellow-500 hover:bg-yellow-400 text-white rounded-xl font-semibold m-1 flex items-center justify-center"
      title="Edit review"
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
          d="M16.862 3.487a2.25 2.25 0 013.182 3.182L7.125 19.588a4.5 4.5 0 01-1.897 1.13l-3.228.968.968-3.228a4.5 4.5 0 011.13-1.897L16.862 3.487z"
        />
      </svg>
    </Link>
  );
}

export default EditReviewButton;
