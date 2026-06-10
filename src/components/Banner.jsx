import "../styles/Banner.css"

function Banner(){
    return(
        <section className="banner">
            <div className="overlay"></div>

            <div className="banner-content">
                <span className="banner-category">
                    ACTION RPG
                </span>

                <h1>Cyberpunk 2077</h1>

                <p>
                    Entre em Night City, uma megalópole obcecada por poder,
                    glamour e modeficações corporais.
                </p>

                <div className="banner-buttons">
                    <button className="play-btn">
                        Ver Detalhes
                    </button>

                    <button className="info-btn">
                        Trailer
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Banner;