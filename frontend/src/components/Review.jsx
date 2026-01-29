import { Link } from "react-router-dom"
import StarRating from "./StarRating";
import DeleteReview from "./DeleteReview";
import Metacritic from "./Metacritic";
import { useState, useEffect } from "react";

function Review({reviews=null, setReviews, review, setReview=null, mode}) {
    const [game, setGame] = useState(null)
    const [postDate, setPostDate] = useState(null)
    const [releaseYear, setReleaseYear] = useState(null)
    
    useEffect(() => {
        let d = new Date(review.date_posted)
        d = d.toLocaleString("en-US", {
            month: "numeric",
            day: "numeric",
            year: "numeric"
        })
        setPostDate(d)

        async function loadGame(game_id) {
            try {
            const response = await fetch(
                `http://localhost:8000/api/game/${game_id}`,
            );
            if (!response.ok)
                throw new Error(`Unable to fetch game data. Game ID: ${game_id}`);
            const data = await response.json();
            setGame(data)
            let d = new Date(data.released)
            d = d.toLocaleString("en-US", {
                year: "numeric"
            })
            setReleaseYear(d)
            } catch (error) {
                console.error(error);
            }
        }
        loadGame(review.game_id)
    }, [])
    
    return <>
        {/* Entire review container */}
        {game && <div
            className="m-5 min-h-[300px] bg-cover bg-center rounded-xl p-4"
            style={{ backgroundImage: `url(${game.background_image})`}}
        >

            {reviews && <div className="flex justify-end">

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
            </div>}

            {/* Game Title & Game Publish Date Container */}
            <div className="flex items-center gap-2">

                <h1 className="bg-blue-100/70 rounded-md inline-block p-2 text-3xl font-semibold max-w-[80%]">{game.name}</h1>

                {/* Published Date Container */}
                {reviews && <div className="flex flex-col bg-blue-100/70 rounded-md inline-block p-2">
                    <div className="text-xs italic">Released:</div>
                    <div className="text-xs">{releaseYear}</div>
                </div>}

            </div>

            {/* Review Details */}
            <div className="flex items-center">
                {mode=="display" && <StarRating value={review.rating} />}
                {mode=="edit" && <StarRating
                    value={review.rating}
                    onChange={(rating) => setReview({ ...review, rating })}
                />}
                {reviews && <Metacritic metacritic={game.metacritic} />}
            </div>

            {/* Review Description */}
            {mode=="display" && review.description != "" && <div className="bg-blue-100/70 rounded-md inline-block p-2">{review.description}</div>}
            {mode=="edit" && <textarea
                className="bg-blue-100/70 rounded-md inline-block p-2"
                name="review"
                id="review"
                defaultValue={review.description}
                placeholder="Edit your review here (Optional)"
                onChange={(e) => { setReview({ ...review, description: e.target.value })}}
                maxLength="255"
            ></textarea>}

            {/* Review Date */}
            {review.date_posted && <div className="flex justify-end">
                <div className="bg-blue-100/70 rounded-md inline-block p-2 m-2 italic">Last Edited: {postDate}</div>
            </div>}
        </div>}
    </>
}

export default Review