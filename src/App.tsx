import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import PokemonListPage from "./pages/PokemonList";
import PokemonAddPage from "./pages/PokemonAdd";
import PokemonEditPage from "./pages/PokemonEdit";
import PokemonDetailPage from "./pages/PokemonDetail";

import Login from "./pages/Login";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/pokemons" replace />} />

          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/pokemons" element={<PokemonListPage />} />
          <Route path="/pokemons/add" element={<PokemonAddPage />} />
          <Route path="/pokemons/:id/edit" element={<PokemonEditPage />} />
          <Route path="/pokemons/:id" element={<PokemonDetailPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
