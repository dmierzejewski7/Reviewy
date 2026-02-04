import { useState, useEffect } from "react";

import StarRating from "./StarRating";
import DeleteReview from "./DeleteReview";
import Metacritic from "./Metacritic";
import EditReviewButton from "./EditReviewButton";

function Review({
  reviews = null,
  setReviews,
  review,
  setReview = null,
  mode,
}) {
    const [game, setGame] = useState(null);
    const [postDate, setPostDate] = useState(null);
    const [releaseYear, setReleaseYear] = useState(null);
    const [backgroundImg, setBackgroundImg] = useState(null);

    function checkCustomURL(url) {
        const image = new Image()
        image.src = url
        image.onload = function() {
            if(this.width > 0) {
                setBackgroundImg(url)
                if(review.custom_background_image != url) setReview({ ...review, custom_background_image: url })
            }
        }
        image.onerror = function() { 
            if(game) {
                setBackgroundImg(game.background_image)
                setReview({ ...review, custom_background_image: "" })
            }
        }
    }

    useEffect(() => {
        let d = new Date(review.date_posted);
        d = d.toLocaleString("en-US", {
            month: "numeric",
            day: "numeric",
            year: "numeric"
        })
        setPostDate(d);

        async function loadGame(game_id) {
        try {
            const response = await fetch(`http://localhost:8000/api/game/${game_id}`)
            if (!response.ok)
            throw new Error(`Unable to fetch game data. Game ID: ${game_id}`)
            
            const data = await response.json();
            setGame(data)
            if(!checkCustomURL(review.custom_background_image)) setBackgroundImg(data.background_image)
            
            let d = new Date(data.released);
            d = d.toLocaleString("en-US", {
                year: "numeric"
            })
            setReleaseYear(d);
        } catch (error) {
            console.error(error);
        }
        }
        loadGame(review.game_id);
    }, []);

  return (
    <>
        {/* Entire review container */}
        {game && (
        <div
          className="aspect-16/9 bg-cover bg-center rounded-xl p-4 flex flex-col"
          style={{
            backgroundImage: `url(${backgroundImg || "/generic.png"})`,
          }}
        >

          {/* Custom Background Image Container / Edit & Delete Buttons */}
          <div className="flex">
            <div className="ml-auto flex">
              {mode == "edit" && (
                <input
                  onChange={(e) => {
                    checkCustomURL(e.target.value)
                  }}
                  placeholder="URL for custom background img"
                  defaultValue={review.custom_background_image}
                  className="bg-blue-100/70 rounded-md inline-block p-2 w-63 mr-2"
                ></input>
              )}
              {mode == "display" && (
                <>
                  <EditReviewButton review_id={review.review_id}/>
                  <DeleteReview
                    review_id={review.review_id}
                    reviews={reviews}
                    setReviews={setReviews}
                  />
                </>
              )}
            </div>
          </div>


          {/* Game Title & Publish Date Container*/}
          <div className="flex ml-8">

            {/* Game Title*/}
            <div className="flex items-center gap-2 w-full">
                <h1 className="bg-blue-100/70 rounded-md inline-block p-2 text-4xl font-semibold max-w-[80%]">
                    {game.name}
                </h1>

                {/* Published Date Container */}
                {reviews && (
                <div className="flex flex-col bg-blue-100/70 rounded-md inline-block p-2">
                    <div className="text-xs italic">Released:</div>
                    <div className="text-xs">{releaseYear}</div>
                </div>
                )}
            </div>

          </div>

          {/* Review Details */}
          <div className="flex items-center ml-6 mt-2">
            <StarRating
                mode={mode}
                value={review.rating}
                onChange={(rating) => setReview({ ...review, rating })}
            />
            {reviews && <Metacritic metacritic={game.metacritic} />}
          </div>

          {/* Review Description */}
          <div className="ml-20 mr-20 mt-5">
            {mode == "display" && review.description != "" && (
              <div className="bg-gray-100/70 rounded-md inline-block p-2">
                {review.description}
              </div>
            )}
            {mode == "edit" && (
              <textarea
                className="bg-blue-100/70 rounded-md inline-block p-2 w-full"
                name="review"
                id="review"
                defaultValue={review.description}
                placeholder="Edit your review here (Optional)"
                onChange={(e) => {
                  setReview({ ...review, description: e.target.value });
                }}
                maxLength="600"
              ></textarea>
            )}
          </div>

          {/* Review Date */}
          {review.date_posted && (
            <div className="mt-auto flex justify-end">
              <div className="bg-blue-100/70 rounded-md inline-block p-2 mr-8 mb-8 mt-6 italic w-fit">
                Last Edited: {postDate}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default Review;
