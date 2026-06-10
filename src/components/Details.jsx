import "../styles/Details.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"
import "swiper/css/navigation"
import { Navigation } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../routes/api"
import GameCard from "./GameCard"

function Details(){
    const { id } = useParams()
    const [game, setGame] = useState(null)
    const [screenshots, setScreenshots] = useState([])
    const [trailer, setTrailer] = useState(null)
    const [similiarGames, setSimiliarGames] = useState([])
    const [isFavorite, setIsFavorite] = useState(false)
    const navigate = useNavigate();
    const API_KEY = import.meta.env.VITE_API_KEY

    useEffect(() => {
        async function getGameDetails() {
            const response = await api.get(
                `games/${id}?key=${API_KEY}`
            )
            setGame(response.data)

            const genreld = response.data.genres[0]?.id;

            if(genreld){
                const similiarResponse = await api.get(
                    `/games?key=${API_KEY}&genres=${genreld}&page_size=10`
                )

                setSimiliarGames(similiarResponse.data.results)
            }

            const screenshotsResponse = await api.get(
                `/games/${id}/screenshots?key=${API_KEY}`
            )
            setScreenshots(screenshotsResponse.data.results)

            const trailerResponse = await api.get(
                `/games/${id}/movies?key=${API_KEY}`
            )

            setTrailer(null)

            if(trailerResponse.data.results.length > 0){
                setTrailer(trailerResponse.data.results[0])
            }
        }
        getGameDetails()
    }, [id])

    useEffect(() => {
        const favorites = 
        JSON.parse(localStorage.getItem("favorites")) || []

        const alreadyFavorite = favorites.some(
            (favorite) => favorite.id === Number(id)
        );

        setIsFavorite(alreadyFavorite)

    }, [id])

    function handleFavorite(){
        const favorites =
        JSON.parse(localStorage.getItem("favorites")) || []

        if(isFavorite){
            const updatedFavorites = favorites.filter(
                (favorite) => favorite.id !== game.id
            )

            localStorage.setItem(
                "favorites",
                JSON.stringify(updatedFavorites)
            )

            setIsFavorite(false)
        }else{
            favorites.push(game)

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            )

            setIsFavorite(true)
        }
    }

    if(!game){
        return <h2>Carregando...</h2>
    }

    return(
        <div className="details">

            <div className="details-banner">
                <img src={game.background_image} alt={game.name} />
            </div>

            <div className="details-content">
                <h1>{game.name}</h1>

                <button className="favorite-btn" onClick={handleFavorite}>
                    {isFavorite
                    ? "❤️ Favoritado"
                    : "🤍 Adicionar aos Favoritos"}
                </button>

                <div className="details-info">
                    <span>⭐ {game.rating}</span>
                    <span>📅 {game.released}</span>
                </div>

                <div className="platformsss">
                    {game.platforms?.map((item) => (
                        <span key={item.platform.id}>
                            🎮 {item.platform.name}
                        </span>
                    ))}
                </div>

                <div className="description">
                    <h2>Descrição</h2>

                    <p>{game.description_raw}</p>
                </div>

                <div className="screenshots">
                    <h2>📸 Screenshots</h2>

                    <div className="screenshots-grid">
                        {screenshots.map((shot) => (
                            <img key={shot.id} src={shot.image} alt="Screenshot do jogo" />
                        ))}
                    </div>
                </div>

                <div className="trailer-section">
                    <h2>🎥 Trailer</h2>

                    {trailer ? (
                        <video 
                        controls
                        poster={trailer.preview}
                        className="game-trailer">
                            <source 
                            src={trailer.data.max}
                            type="video/mp4"/>
                        </video>

                    ) : (
                        <p>Trailer não disponivel.</p>
                    )}
                </div>

                <div className="similiar-games">
                    <h2>🎮 Jogos Semelhantes</h2>

                    <Swiper
                    navigation={true}
                    modules={[Navigation]}
                    spaceBetween={20}
                    breakpoints={{
                        320: {
                            slidesPerView: 1.2,
                        },
                        480: {
                            slidesPerView: 2,
                        },
                        768: {
                            slidesPerView: 3,
                        },
                        1024: {
                            slidesPerView: 4,
                        },
                    }}>
                      {similiarGames
                      .filter((similiarGame) => similiarGame.id !== game.id)
                      .map((similiarGame) => (

                        <SwiperSlide key={similiarGame.id}>
                            <GameCard game={similiarGame}/>
                        </SwiperSlide>
                      ))}
                    </Swiper>                    
                </div>

                <button className="botao-voltar" onClick={() => navigate(-1)}>
                  ⇦  Voltar
                </button>
            </div>
        </div>
    )
}

export default Details

/*
<div className="similiar-grid">
                        {similiarGames.map((game) => (
                            <GameCard 
                            key={game.id}
                            game={game}/>
                        ))}
                    </div>
*/