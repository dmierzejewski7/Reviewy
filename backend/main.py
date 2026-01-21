from fastapi import FastAPI, HTTPException
from schemas import ReviewIn, ReviewOut, ReviewUpdate
from db import get_all_reviews

app = FastAPI()


# GET all reviews
@app.get("/api/reviews")
def endpoint_get_reviews() -> list[ReviewOut]:
    return get_all_reviews()
