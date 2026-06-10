import "../styles/Footer.css"
import { FaGithub, FaLinkedin } from "react-icons/fa"

function Footer(){
    return(
        <footer className="footer">
            <div className="footer-content">
                <h2>🎮 GameVerse</h2>

                <p>
                    Descubra, explore e acompanhe os melhores jogos
                    através da RAWG API.
                </p>

                <div className="footer-tech">
                    <span>React</span>
                    <span>Vite</span>
                    <span>RAWG API</span>
                </div>

                <div className="footer-nav">
                    <span>Home</span>
                    <span>Favoritos</span>
                </div>

                <div className="footer-links">
                    <a href="#">
                        <FaGithub />
                    </a>
                    <a href="#">
                        <FaLinkedin />
                    </a>
                </div>

                <span>
                    2026 GameVerse. Todos os direitos reservados.
                </span>
            </div>
        </footer>
    )
}

export default Footer