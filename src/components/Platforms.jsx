import "../styles/Platforms.css"
import ps5 from "../assets/ps.jpg"
import xbox from "../assets/xbox.jpg"
import pc from "../assets/pc.jpg"
import nintendo from "../assets/nintendo.jpg"

function Platforms(){
    return(
        <section className="platforms">
            <h2>🎮 Plataformas</h2>

            <div className="platforms-container">

                <div 
                className="platform-card"
                style={{ backgroundImage: `url(${ps5})`}}>
                    <div className="overlays">
                        <h3>PlayStation 5</h3>
                        <p>Jogos de nova geração</p>
                    </div>
                </div>

                <div 
                className="platform-card"
                style={{ backgroundImage: `url(${xbox})`}}>
                    <div className="overlays">
                        <h3>Xbox Series X|S</h3>
                        <p>Performance extrema</p>
                    </div>
                </div>

                <div 
                className="platform-card"
                style={{ backgroundImage: `url(${pc})`}}>
                    <div className="overlays">
                        <h3>PC Gaming</h3>
                        <p>A maior biblioteca de jogos</p>
                    </div>
                </div>

                <div 
                className="platform-card"
                style={{ backgroundImage: `url(${nintendo})`}}>
                    <div className="overlays">
                        <h3>Nintendo Switch</h3>
                        <p>Diversão em qualquer lugar</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Platforms