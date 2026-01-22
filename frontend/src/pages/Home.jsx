import { useEffect } from "react"
import { useState } from "react"
import { Link } from "react-router-dom"

import StarRating from "../components/StarRating"
import DeleteReview from "../components/DeleteReview"

function Home() {
    const [reviews, setReviews] = useState([])

    useEffect(() => {
        async function loadGame(game_id) {
            try {
                const key = "a1fd8a3565204209a438b48182058a06"
                const response = await fetch(`https://api.rawg.io/api/games/${game_id}?key=${key}`)
                if(!response.ok) throw new Error(`Unable to fetch game data. Game ID: ${game_id}`)
                const data = await response.json()
                return data.name
            }
            catch(error) {
                console.error(error)
            }
        }

        async function loadReviews() {
            try{
                const response = await fetch("http://localhost:8000/api/reviews")
                if(!response.ok) throw new Error("Unable to fetch review data")
                const data = await response.json()

                for(let i = 0; i < data.length; i++) {
                    data[i].game_title = await loadGame(data[i].game_id)
                }

                setReviews(data)
            }
            catch(error) {
                console.error(error)
            }
        }

        loadReviews()
    }, [])

    return (
        <>
                {reviews.map((review) =>
                <div key={review.review_id}>
                    <Link to={`/${review.review_id}/EditReview`}>
                        <button>Edit</button>
                    </Link>
                    <DeleteReview review_id={review.review_id} reviews={reviews} setReviews={setReviews} ></DeleteReview>
                    <h1>{review.game_title}</h1>

                    <StarRating />
                    <div>
                        <div>{review.description}</div>
                        <div>{review.date_posted}</div>
                    </div>
            </div>

            )}
        </>
    )
}

export default Home
