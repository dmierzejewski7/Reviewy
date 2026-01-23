from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from schemas import ReviewIn, ReviewOut, ReviewUpdate, GameOut
from db import get_all_reviews, get_review, create_new_review, edit_review, delete_review
from api import get_api_game, get_api_games

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# GET all reviews
@app.get("/api/reviews")
def endpoint_get_reviews() -> list[ReviewOut]:
    return get_all_reviews()


# GET API game information
@app.get("/api/game/{game_id}")
async def endpoint_get_game(game_id: int) -> GameOut:
    return await get_api_game(game_id)


# GET game search
@app.get("/api/games")
async def endpoint_get_games(search_query: str | None = None) -> list[GameOut]:
    return await get_api_games(search_query)


# GET review by id
@app.get("/api/reviews/{review_id}")
def endpoint_get_review(review_id: int) -> ReviewOut:
    review = get_review(review_id)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    return review


# POST new review
@app.post("/api/reviews")
def endpoint_new_review(review_in: ReviewIn) -> ReviewOut:
    new_review = create_new_review(review_in=review_in)
    return new_review


# PUT - update review
@app.put("/api/reviews/{review_id}")
def endpoint_edit_review(review_id: int, review_update: ReviewUpdate) -> ReviewOut:
    review = edit_review(review_id, review_update=review_update)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    return review


# DELETE - delete review
@app.delete("/api/reviews/{review_id}")
def endpoint_delete_review(review_id: int):
    deleted = delete_review(review_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Review not found")
    return deleted
