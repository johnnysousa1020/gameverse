import "../styles/Header.css"
import { useState, useEffect, useRef } from "react";
import { FaSearch, FaHeart, FaUserCircle } from "react-icons/fa"
import { Link } from "react-router-dom";

function Header({ searchTerm, setSearchTerm }){
    const [showProfileMenu, setShowProfileMenu] = useState(false)
    const [favoritesCount, setFavoritesCount] = useState(0)
    const menuRef = useRef(null)

    useEffect(() => {
        const favorites =
        JSON.parse(localStorage.getItem("favorites")) || []

        setFavoritesCount(favorites.length)
    }, [])

    useEffect(() => {
        function handleClickOutside(event){
            if(
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ){
                setShowProfileMenu(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            )
        }
    }, [])

    return(
        <header className="header">
            <div className="logo">
                <span>🎮</span>
                <h1>GameVerse</h1>
            </div>

            <div className="search-box">
                <FaSearch className="search-icon"/>
                <input 
                type="text" 
                placeholder="Buscar jogos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}/>
            </div>

            <div className="header-icons">
                <Link to="/favorites" className="header-favoritos">
                <FaHeart />
                </Link>
                <FaUserCircle className="profile-icon" onClick={() => setShowProfileMenu(!showProfileMenu)}/>
                {
                    showProfileMenu && (
                        <div className="profile-menu" ref={menuRef}>

                            <div className="profile-top">
                                <FaUserCircle className="profile-avatar"/>
                            

                            <div className="profile-section">
                                <h3>Meu Perfil</h3>
                                <span>GameVerse User</span>
                            </div>
                            </div>

                            <div className="profile-divider"></div>

                            <div className="profile-item">
                                <FaHeart />
                                <div>
                                <strong>Favoritos</strong>
                                <span>{favoritesCount} {favoritesCount === 1 ? "Jogo salvo" : "Jogos salvos"}</span>
                                </div>
                            </div>

                            <div className="profile-divider"></div>

                            <div className="profile-about">
                                <h4>🎮 GameVerse</h4>
                                <p>
                                    Descubra jogos, assista trailers e
                                    salve seus jogos.
                                </p>
                            </div>
                        </div>
                    )
                }
            </div>
        </header>
    )
}

export default Header;