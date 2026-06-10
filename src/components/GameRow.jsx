import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"
import "swiper/css/navigation"
import { Navigation } from "swiper/modules";
import GameCard from "./GameCard";
import "../styles/GameRow.css"

function GameRow({ title, games}){
    return(
        <section className="game-row">
            <div className="row-header">
                <h2>{title}</h2>
            </div>

                <Swiper 
                spaceBetween={20}
                navigation={true}
                modules={[Navigation]}
                breakpoints={{
                    320:{
                        slidesPerView: 1.2,
                    },
                    480:{
                        slidesPerView: 2,
                    },
                    768:{
                        slidesPerView: 3,
                    },
                    1024:{
                        slidesPerView: 4,
                    },
                    1400:{
                        slidesPerView: 5,
                    },
                }}>

                    {games.map((game) => (
                        <SwiperSlide key={game.id}>
                            <GameCard game={game}/>
                        </SwiperSlide>
                    ))}
                </Swiper>
        </section>
    )
}

export default GameRow