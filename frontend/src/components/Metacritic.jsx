import { useEffect, useState } from "react"

function Metacritic({metacritic}) {
    const [ color, setColor ] = useState("")

    useEffect(() => {
        if (metacritic > 90) {
            setColor("bg-green-200/80")
        } else if (metacritic > 75) {
            setColor("bg-yellow-200/80")
        } else {
            setColor("bg-red-200/80")
        }
    }, [])

    return (
        <>
            {metacritic && <div className={color + " rounded-md inline-block p-2 max-h-10 text-l font-bold"}>{metacritic}</div>}
        </>
    )
}

export default Metacritic
