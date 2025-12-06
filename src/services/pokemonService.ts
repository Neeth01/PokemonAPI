// src/services/pokemonService.ts

const API_URL = "http://localhost:8000/api";

export type Pokemon = {
  id: number;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: string[];
};

export type PokemonPayload = Omit<Pokemon, "id">;

function getAuthHeaders(extra: HeadersInit = {}): HeadersInit {
  const token = localStorage.getItem("token");
  if (token) {
    return {
      ...extra,
      Authorization: `Bearer ${token}`,
    };
  }
  return extra;
}

function getJsonOrThrow(res: Response, message: string) {
  if (!res.ok) {
    throw new Error(message);
  }
  return res.json();
}

// GET all
export async function getPokemons(): Promise<Pokemon[]> {
  const res = await fetch(`${API_URL}/pokemons`, {
    headers: getAuthHeaders(),
  });
  return getJsonOrThrow(res, "Erreur lors du chargement des Pokémon");
}

// GET one
export async function getPokemon(id: number): Promise<Pokemon> {
  const res = await fetch(`${API_URL}/pokemons/${id}`, {
    headers: getAuthHeaders(),
  });
  return getJsonOrThrow(res, "Pokémon introuvable");
}

// CREATE
export async function createPokemon(data: PokemonPayload): Promise<Pokemon> {
  const res = await fetch(`${API_URL}/pokemons`, {
    method: "POST",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data),
  });
  return getJsonOrThrow(res, "Erreur lors de l'ajout du Pokémon");
}

// UPDATE
export async function updatePokemon(
  id: number,
  data: PokemonPayload
): Promise<Pokemon> {
  const res = await fetch(`${API_URL}/pokemons/${id}`, {
    method: "PUT",
    headers: getAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data),
  });
  return getJsonOrThrow(res, "Erreur lors de la modification du Pokémon");
}

// DELETE
export async function deletePokemon(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/pokemons/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    throw new Error("Erreur lors de la suppression du Pokémon");
  }
  // on ignore le body, même s'il y en a un
}

// Alias pour compat (si tu as encore ces noms quelque part)
export {
  getPokemons as fetchPokemons,
  getPokemon as fetchPokemon,
  createPokemon as addPokemon,
};
