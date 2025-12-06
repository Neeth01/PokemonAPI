// src/pages/PokemonDetail.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Pokemon } from "../services/pokemonService";
import { fetchPokemon } from "../services/pokemonService";

export default function PokemonDetailPage() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPokemon(Number(id));
        setPokemon(data);
      } catch (e) {
        console.error(e);
        setError("Pokémon introuvable.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return <div className="mt-24 text-center text-gray-300">Chargement...</div>;
  }

  if (error || !pokemon) {
    return <div className="mt-24 text-center text-red-400">{error || "Pokémon introuvable."}</div>;
  }

  return (
    <div className="mt-24 max-w-xl mx-auto px-4">
      <div className="bg-black/70 border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/60 flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-pink-500 to-cyan-400 blur-lg opacity-60" />
          <img
            src={pokemon.picture}
            alt={pokemon.name}
            className="w-32 h-32 object-contain rounded-3xl bg-black/70 border border-white/10 absolute inset-0 m-auto"
          />
        </div>
        <h1 className="text-3xl font-extrabold">{pokemon.name}</h1>
        <p className="text-sm text-gray-300">
          HP: <span className="text-green-400 font-semibold">{pokemon.hp}</span>{" "}
          • CP: <span className="text-cyan-400 font-semibold">{pokemon.cp}</span>
        </p>
        <p className="text-sm text-pink-300">
          {pokemon.types.join(" / ")}
        </p>
      </div>
    </div>
  );
}
