from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from db_models import DBReview
from schemas import ReviewIn, ReviewOut, ReviewUpdate

DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/reviews"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(engine)


def get_all_reviews() -> list[ReviewOut]:
    reviews = []
    with SessionLocal() as db:
        stmt = select(DBReview)
        db_reviews = db.scalars(stmt).all()
        for db_review in db_reviews:
            reviews.append(db_review)
        return reviews


def get_review(review_id: int) -> ReviewOut | None:
    with SessionLocal() as db:
        stmt = select(DBReview).where(DBReview.review_id == review_id)
        review = db.scalar(stmt)

        if review is None:
            return None
        return ReviewOut(
            review_id=review.review_id,
            game_id=review.game_id,
            rating=review.rating,
            description=review.description,
            date_posted=review.date_posted

        )
