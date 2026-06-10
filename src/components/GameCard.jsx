import "../styles/GameCard.css"
import { Link } from "react-router-dom";

function GameCard({ game }){
    return(
        <Link 
        to={`/game/${game.id}`}
        className="game-link">
        <div className="game-card">
            <img 
            src={game.background_image || "https://via.placeholder.com/600x800?text=Sem+Imagem"} 
            alt={game.name} />

            <div className="game-info">
                <h3>{game.name}</h3>
                <span>⭐ {game.rating}</span>
            </div>
        </div>
        </Link>
    )
}

export default GameCard;