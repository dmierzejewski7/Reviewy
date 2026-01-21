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
