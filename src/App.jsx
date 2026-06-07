import "./css/app.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Homepage";
import {Routes, Route} from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";
import Navbar from "./components/navbar";

function App() {
  return (
    <MovieProvider>
      <Navbar />  
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </main>
    </MovieProvider>
  );
}



export default App
