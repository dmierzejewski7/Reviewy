from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String
from datetime import date


class Base(DeclarativeBase):
    pass


class DBReview(Base):
    __tablename__ = "reviews"

    review_id: Mapped[int] = mapped_column(primary_key=True)
    game_id: Mapped[int] = mapped_column()
    rating: Mapped[int] = mapped_column()
    description: Mapped[str] = mapped_column()
    date_posted: Mapped[date] = mapped_column(default=date.today)


    custom_background_image: Mapped[str | None] = mapped_column(
        String,
        nullable=True
    )
