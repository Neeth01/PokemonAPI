// src/components/PokemonCard.tsx
import type { Pokemon } from "../services/pokemonService";
import { Link } from "react-router-dom";

type Props = {
  pokemon: Pokemon;
  onDelete: (id: number) => void;
};

export default function PokemonCard({ pokemon, onDelete }: Props) {
  const handleDelete = () => {
    if (pokemon.id) {
      onDelete(pokemon.id);
    }
  };

  return (
    <div className="pokemon-card">
      <img src={pokemon.picture} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
      <p>
        HP : <strong>{pokemon.hp}</strong> · CP : <strong>{pokemon.cp}</strong>
      </p>
      <p>{pokemon.types.join(" / ")}</p>

      <div className="pokemon-actions">
        <Link to={`/pokemons/${pokemon.id}`} className="btn-secondary">
          Détails
        </Link>
        <Link to={`/pokemons/${pokemon.id}/edit`} className="btn-primary">
          Modifier
        </Link>
        {pokemon.id && (
          <button onClick={handleDelete} className="btn-danger">
            Supprimer
          </button>
        )}
      </div>
    </div>
  );
}
