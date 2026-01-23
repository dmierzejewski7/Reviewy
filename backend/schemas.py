from pydantic import BaseModel
from datetime import date


class ReviewIn(BaseModel):
    game_id: int
    rating: int
    description: str


class ReviewOut(BaseModel):
    review_id: int
    game_id: int
    rating: int
    description: str
    date_posted: date


class ReviewUpdate(BaseModel):
    rating: int
    description: str


class GameOut(BaseModel):
    game_id: int
    name: str
    metacritic: int | None = None
    released: date | None = None
    background_image: str | None = None
