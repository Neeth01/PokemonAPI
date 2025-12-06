// src/pages/PokemonEdit.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PokemonForm from "../components/PokemonForm";
import type { Pokemon } from "../services/pokemonService";
import { fetchPokemon } from "../services/pokemonService";

export default function PokemonEditPage() {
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
    <div className="max-w-3xl mx-auto px-4 mt-24">
      <PokemonForm pokemon={pokemon} isEdit />
    </div>
  );
}
