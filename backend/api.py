from fastapi import FastAPI, HTTPException
import requests
key = "a1fd8a3565204209a438b48182058a06"
URL = "https://api.rawg.io/api/games"

app = FastAPI()

async def get_api_game_title(game_id):

    try:
        print(f"{URL}/{game_id}")
        response = requests.get(
            f"{URL}/{game_id}",
            params={"key":key}
        )
        data = response.json()

        return data["name"]

    except requests.RequestException:
        raise HTTPException(status_code=404,detail="Game not found")
