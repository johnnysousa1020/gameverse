import Header from '../components/Header'
import Banner from '../components/Banner'
import { useEffect, useState } from 'react'
import api from '../routes/api'
import GameRow from '../components/GameRow'
import Platforms from '../components/Platforms'
import ScrollToTop from '../components/ScrollToTop'
import Footer from '../components/Footer'

function Home() {
  const [popularGames, setPopularGames] = useState([])
  const [trendingGames, setTrendingGames] = useState([])
  const [topGames, setTopGames] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState([])

  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    async function getGames() {
      try{
        const popularResponse = await api.get(
          `/games?key=${API_KEY}&ordering=-rating`
        )

        const trendingResponse = await api.get(
          `/games?key=${API_KEY}&ordering=-added`
        )

        const topResponse = await api.get(
          `/games?key=${API_KEY}&ordering=-metacritic`
        )

        setPopularGames(popularResponse.data.results);
        setTrendingGames(trendingResponse.data.results);
        setTopGames(topResponse.data.results.filter(
          (game) => game.background_image
        ))
      } catch (error){
        console.log(error)
      }
    }

    getGames()
  }, [])

  useEffect(() => {

    if (!searchTerm.trim()){
      setSearchResults([]);
      return
    }

    async function searchGames() {
      try{
        const response = await api.get(
          `/games?key=${API_KEY}&search=${searchTerm}`
        );
        setSearchResults(response.data.results)
      }catch(error){
        console.log(error)
      }
    }

    searchGames()
  }, [searchTerm])

  return (
    <>
    <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
    <Banner />

  {
    searchTerm.trim() ? (
    searchResults.length > 0 ? (
    
      <GameRow 
      title={`🔎 Resultados para "${searchTerm}"`}
      games={searchResults}/>

    ) : (

      <div className='no-results'>
        <h2>Nenhum jogo encontrado.</h2>
        <p>Tente pesquisar outro nome.</p>
      </div>

  )

  ) : (

    <>
    <GameRow 
    title="Jogos Populares"
    games={popularGames}/>

    <GameRow 
    title="Jogos em Alta"
    games={trendingGames}/>

    <GameRow 
    title="Melhores Avaliados"
    games={topGames}/>

     <Platforms />

     <Footer />

     <ScrollToTop />
    </>
     )
  }
  </>
  )
}

export default Home