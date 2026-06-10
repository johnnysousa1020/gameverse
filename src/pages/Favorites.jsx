import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";
import { useNavigate } from "react-router-dom";
import "../styles/Favorites.css"

function Favorites(){
    const [favorites, setFavorites] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || []
        setFavorites(savedFavorites)
    }, [])

    return(
        <div className="favorites-page">
            <h1>Meus Favoritos</h1>

            <button className="botao-voltar" onClick={() => navigate(-1)}>
                ⇦  Voltar
            </button>

            {favorites.length === 0 ? (
                <p>Nenhum jogo favoritado.</p>
            ) : (
                <div className="favorites-grid">
                    {favorites.map((game) => (
                        <GameCard key={game.id} game={game}/>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Favorites