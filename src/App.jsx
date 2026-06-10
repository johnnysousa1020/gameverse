import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./components/Details";
import Favorites from "./pages/Favorites";
import './App.css'

function App(){
  return(
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/game/:id" element={<Details />}/>
      <Route path="/favorites" element={<Favorites />}/>
    </Routes>
  )
}

export default App
