import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import StarRating from "../components/StarRating";
import DeleteReview from "../components/DeleteReview";
import Metacritic from "../components/Metacritic";

function Home() {
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    async function loadGame(game_id) {
      try {
        const response = await fetch(
          `http://localhost:8000/api/game/${game_id}`,
        );
        if (!response.ok)
          throw new Error(`Unable to fetch game data. Game ID: ${game_id}`);
        const data = await response.json();
        return data;
      } catch (error) {
        console.error(error);
      }
    }

    async function loadReviews() {
      try {
        const response = await fetch("http://localhost:8000/api/reviews");
        if (!response.ok) throw new Error("Unable to fetch review data");
        const data = await response.json();

        for (let i = 0; i < data.length; i++) {
          let game = await loadGame(data[i].game_id)
          data[i].game_title = game.name;
          data[i].game_published = game.released;
          data[i].background_image = game.background_image;
          data[i].metacritic = game.metacritic;
        }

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
      <Link className="bg-blue-600 border border-gray-300 border-t-2 rounded-xl p-3 text-gray-50 font-semibold" to={"/AddReview"}>
        <button>Add</button>
      </Link>
      {reviews == null && <h1>Loading page</h1>}
      {reviews != null && reviews.map((review) => (
        <div key={review.review_id}>

          {/* Entire review container */}
          <div
            className="m-5 min-h-[300px] bg-cover bg-center rounded-xl p-4"
            style={{ backgroundImage: `url(${review.background_image})`}}
          >

          <div className="flex justify-end">

              {/* Edit Button */}
              <Link className="w-10 h-10 bg-yellow-100 border border-gray-300 border-t-2 rounded-xl bg-gray-700 font-semibold m-1 text-xs flex items-center justify-center" to={`/${review.review_id}/EditReview`}>
                <button>Edit</button>
              </Link>

              {/* Delete Review Button */}
              <DeleteReview
                review_id={review.review_id}
                reviews={reviews}
                setReviews={setReviews}
              ></DeleteReview>
            </div>

            {/* Game Title & Game Publish Date Container */}
            <div className="flex items-center gap-2">

              <h1 className="bg-blue-100/70 rounded-md inline-block p-2 text-3xl font-semibold max-w-[80%]">{review.game_title}</h1>

              {/* Published Date Container */}
              <div className="flex flex-col bg-blue-100/70 rounded-md inline-block p-2">
               <div className="text-xs italic">Released:</div>
               <div className="text-xs">{review.game_published}</div>
              </div>

            </div>

            {/* Review Details */}
            <div className="flex items-center">
              <StarRating value={review.rating} />
              <Metacritic metacritic={review.metacritic} />
            </div>

            {/* Review Description */}
            <div className="bg-blue-100/70 rounded-md inline-block p-2">{review.description}</div>

            {/* Review Date */}
            <div className="flex justify-end">
              <div className="bg-blue-100/70 rounded-md inline-block p-2 m-2 italic">Last Edited: {review.date_posted}</div>
            </div>
          </div>


        </div>
      ))}
    </>
  );
}

export default Home;
