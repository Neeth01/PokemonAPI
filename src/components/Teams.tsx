import { useState } from "react";
import POKEMONS from "../model/mock-pokemon";

function getTypeColor(type: string) {
  switch (type) {
    case "Feu":
      return "#ff4d4dff";
    case "Eau":
      return "#6098faff";
    case "Plante":
      return "#34D399";
    case "Insecte":
      return "#20a754ff";
    case "Electrik":
      return "#FACC15";
    case "Psy":
      return "#A78BFA";
    case "Combat":
      return "#F97316";
    case "Glace":
      return "#38BDF8";
    case "Dragon":
      return "#8B5CF6";
    case "Ténèbres":
      return "#4B5563";
    case "Fée":
      return "#F9A8D4";
    case "Normal":
      return "#ffffffff";
    case "Poison":
      return "#b600a6ff";
    default:
      return "#6B7280";
  }
}

function Teams() {
  const [pokemons, setPokemons] = useState(POKEMONS);

  const handleRemove = (id: number) => {
    setPokemons((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="relative stage min-h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="wrap py-8 text-center">
        <h1 className="chrome text-5xl font-extrabold tracking-widest glitch">
          THE TEAM <span className="text-pink-500"></span>
        </h1>
        <p className="sub text-gray-300 mt-2">{pokemons.length} pokémons</p>
      </header>

      <main className="wrap flex flex-wrap justify-center gap-10 py-10">
        {pokemons.map((pokemon) => {
          const bgColor = getTypeColor(pokemon.types[0]);

          // 👉 state pour gérer la bordure au hover
          const [borderColor, setBorderColor] = useState("#ff0080");

          return (
            <div
              key={pokemon.id}
              className="ucard neon relative flex flex-col border-6 rounded-2xl w-72 p-4 hover:scale-105 transition-transform duration-300"
              data-tilt
              style={{ backgroundColor: bgColor, borderColor: borderColor }}
              onMouseEnter={() => setBorderColor("#00ffe1")} 
              onMouseLeave={() => setBorderColor("#ff0080")} 
            >
              <div className="relative overflow-hidden rounded-lg border border-gray-700">
                <img
                  src={pokemon.picture}
                  alt={pokemon.name}
                  className="w-full object-cover saturate-200 contrast-150"
                />
              </div>

              <div className="p-3">
                <h6 className="text-2xl font-bold chrome mb-2 uppercase">
                  {pokemon.name}
                </h6>
                <p className="text-gray-300 text-sm mb-1">
                  <span className="text-pink-400">HP</span>: {pokemon.hp} |{" "}
                  <span className="text-green-400">CP</span>: {pokemon.cp}
                </p>
                <p className="text-xs text-yellow-400 tracking-widest">
                  {pokemon.types.join(", ")}
                </p>
                <button
                  onClick={() => handleRemove(pokemon.id)}
                  className="text-pink-400 font-bold hover:text-red-600 transition-colors"
                >
                  ✖
                </button>
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}

export default Teams;
