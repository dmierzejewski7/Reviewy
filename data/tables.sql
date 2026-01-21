DROP TABLE IF EXISTS reviews;

CREATE TABLE reviews(
    review_id SERIAL PRIMARY KEY,
    game_id INT,
    rating INT,
    description VARCHAR(255),
    date_posted DATE DEFAULT CURRENT_DATE
);

INSERT INTO reviews (game_id, rating, description)
VALUES (3498, 4, 'Cool game');