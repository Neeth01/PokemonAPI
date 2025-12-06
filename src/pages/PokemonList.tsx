// src/pages/PokemonList.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Pokemon } from "../services/pokemonService";
import { fetchPokemons, deletePokemon } from "../services/pokemonService";

export default function PokemonListPage() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPokemons();
        setPokemons(data);
      } catch (e) {
        console.error(e);
        setError("Impossible de charger les pokémons.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer ce Pokémon ?")) return;
    try {
      await deletePokemon(id);
      setPokemons((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      console.error(e);
      alert("Impossible de supprimer ce Pokémon.");
    }
  };

  if (loading) {
    return (
      <div className="mt-24 text-center text-gray-300">
        Chargement des pokémons...
      </div>
    );
  }

  if (error) {
    return <div className="mt-24 text-center text-red-400">{error}</div>;
  }

  if (pokemons.length === 0) {
    return (
      <div className="mt-24 text-center text-white">Aucun Pokémon trouvé.</div>
    );
  }

  return (
    <div className="page">
      <div className="list-hero">
        <div>
          <h1>Pokédex API</h1>
          <p className="subtitle">
            Gère tes pokémons : ajout, modification, suppression.
          </p>
        </div>
        <button
          onClick={() => navigate("/pokemons/add")}
          className="btn btn-primary add-pokemon-btn"
        >
          + Ajouter un Pokémon
        </button>
      </div>

      <div className="pokemon-grid">
        {pokemons.map((p) => (
          <div key={p.id} className="pokemon-card">
            <img src={p.picture} alt={p.name} />
            <h3>{p.name}</h3>
            <p>
              HP : <strong>{p.hp}</strong> · CP : <strong>{p.cp}</strong>
            </p>
            <p>{p.types.join(" / ")}</p>

            <div className="pokemon-actions">
              <button
                onClick={() => navigate(`/pokemons/${p.id}`)}
                className="btn btn-secondary"
              >
                Détails
              </button>
              <button
                onClick={() => navigate(`/pokemons/${p.id}/edit`)}
                className="btn btn-primary"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="btn btn-danger"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
