from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from db_models import DBReview
from schemas import ReviewIn, ReviewOut, ReviewUpdate

DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/reviews"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(engine)


# GET all reviews
def get_all_reviews() -> list[ReviewOut]:
    reviews = []
    with SessionLocal() as db:
        stmt = select(DBReview)
        db_reviews = db.scalars(stmt).all()
        for db_review in db_reviews:
            reviews.append(db_review)
        return reviews


# GET review by id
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
            date_posted=review.date_posted,
            custom_background_image=review.custom_background_image,
        )


# POST new review
def create_new_review(review_in: ReviewIn) -> ReviewOut:
    with SessionLocal() as db:
        review_model = DBReview(**review_in.model_dump())
        db.add(review_model)
        db.commit()
        db.refresh(review_model)
    if review_model is not None:
        return ReviewOut(
            review_id=review_model.review_id,
            game_id=review_model.game_id,
            rating=review_model.rating,
            description=review_model.description,
            date_posted=review_model.date_posted,
            custom_background_image=review_model.custom_background_image,
        )


# PUT - update review
def edit_review(review_id: int, review_update: ReviewUpdate) -> ReviewOut | None:
    with SessionLocal() as db:
        stmt = select(DBReview).where(DBReview.review_id == review_id)
        review = db.scalar(stmt)

        if review is None:
            return None

        review.rating = review_update.rating
        review.description = review_update.description
        review.custom_background_image = review_update.custom_background_image

        db.commit()
        db.refresh(review)

        return ReviewOut(
            review_id=review.review_id,
            game_id=review.game_id,
            rating=review.rating,
            description=review.description,
            date_posted=review.date_posted,
            custom_background_image=review.custom_background_image,
        )


# DELEETE - delete review
def delete_review(review_id: int) -> bool:
    with SessionLocal() as db:
        stmt = select(DBReview).where(DBReview.review_id == review_id)
        review = db.scalar(stmt)

        if review is None:
            return False

        db.delete(review)
        db.commit()
        return True
