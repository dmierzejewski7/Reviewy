# REVIEWY

## Overview
A full-stack video game review application that allows a single user to track their personal video game ratings and reviews. The core goal of the app is to answer the following:

**What games have I played, and how did I feel about them?**

Reviewy leverages the RAWG Video Games Database API to enrich reviews with game metadata and visuals, creating a more immersive and personalized reviewing experience.

---

## Features (MVP)

- Create, view, update, and delete game reviews (CRUD)
- Track game title, release year, rating (1–5 stars), optional written review, and review date
- Dynamically render review cards with game-specific background images
- Pull game data (title, release year, images) from the RAWG external API
- Upload a custom background image to override the default game artwork
- Automatically update the review date when a review is edited
- Display reviews in dynamic, responsive page views

---

## Tech Stack

### Frontend
- React
- JavaScript
- TailwindCSS

### Backend
- Python
- FastAPI
- SQLAlchemy
- Psycopg

### Database
- SQL
- Docker (for spinning up the database)

### External API
- RAWG Video Games Database API
  `https://rawg.io/apidocs`

---

## Project Resources

Additional project resources can be found in the `./docs` directory.

- Entity Relationship Diagram (ERD)
- Wireframe

---

## Setup Instructions

### 1. Clone the repository

`git clone git@ssh.gitlab.galvanize.com:rrhusain03/video-game-reviews.git`

### 2. Spin up the SQL database using Docker

Create a container using the provided `docker-compose.yml` file:
`docker compose up -d`

Open database operations:
`docker exec -it postgres_db psql -U postgres`

Navigate to the newly created database (if not already connected):
`\c reviews`

Initialize the database with the provided schema and starter data (optional):
`\i data/tables.sql`

### 3. Spin up virtual environment
Open a new Terminal window/tab
Mac: `cmd+t`
Windows: `control+t`

Open the backend directory
`cd backend`

Create virtual environment
`python -m venv .venv`

### 4. Complete backend setup and start server
Ensure pip is up to date:
`pip install --upgrade pip`

Install requirements
`pip install -r requirements.txt`

Start the backend server
`fastapi dev main.py`

### 5. Complete frontend setup and start server
Open a new Terminal window/tab
Mac: `cmd+t`
Windows: `control+t`

Navigate to the frontend directory:
`cd ..`
`cd frontend`

Install dependencies
`npm install`

Start frontend server
`npm run dev`

### 6. Visit the app
Open your browser and navigate to:
`http://localhost:5173/`
Start tracking your video game reviews 

Authors: Ethan Castro, Rushan Husain, Danielle Mierzejewski, Roman Moore
