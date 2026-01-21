from fastapi import FastAPI, HTTPException
from schemas import ReviewIn, ReviewOut, ReviewUpdate
from db import get_all_reviews, get_review

app = FastAPI()


# GET all reviews
@app.get("/api/reviews")
def endpoint_get_reviews() -> list[ReviewOut]:
    return get_all_reviews()


# Get review
@app.get("/api/revies/{review_id}")
def endpoint_get_review(review_id: int) -> ReviewOut:
    review = get_review(review_id)
    if not review:
        raise HTTPException(status_code=404, detail="review not found")
    return review
