import { useEffect, useState } from "react"
import "../styles/ScrollToTop.css"

function ScrollToTop(){
    const [showButton, setShowButton] = useState(false)

    useEffect(() => {
        function handleScroll(){
            if(window.scrollY > 400){
                setShowButton(true)
            }else{
                setShowButton(false)
            }
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    function scrollToTop(){
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    return(
        showButton && (
            <button className="scroll-top" onClick={scrollToTop}>
                ⇧
            </button>
        )
    )
}

export default ScrollToTop