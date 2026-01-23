from fastapi import FastAPI, HTTPException
import requests
from schemas import GameOut
from datetime import date

key = "a1fd8a3565204209a438b48182058a06"
URL = "https://api.rawg.io/api/games"

app = FastAPI()


def convertToModel(game: dict) -> GameOut:
    gameOut = GameOut(
        game_id=game["id"],
        name=game["name"],
    )
    if game["metacritic"] is not None:
        gameOut.metacritic = game["metacritic"]
    if game["released"] is not None:
        gameOut.released = date.fromisoformat(game["released"])
    if game["background_image"] is not None:
        gameOut.background_image = game["background_image"]

    return gameOut


async def get_api_game(game_id):
    try:
        response = requests.get(
            f"{URL}/{game_id}",
            params={"key": key}
        )
        data = response.json()

        return convertToModel(data)

    except requests.RequestException:
        raise HTTPException(status_code=404, detail="Game not found")


async def get_api_games(search_query):
    try:
        query_params = {
            "key": key
        }
        if search_query is not None:
            query_params["search"] = search_query
        response = requests.get(
            f"{URL}",
            params=query_params
        )
        data = response.json()

        games = []

        for result in data["results"]:
            games.append(convertToModel(result))

        return games

    except requests.RequestException:
        raise HTTPException(status_code=404, detail="Game not found")
