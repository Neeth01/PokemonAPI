export type Pokemon = {
  id: number;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: string[];
  color?: string;
  created?: string | Date;
};

export type PokemonPayload = Omit<Pokemon, "id"> & { id?: number };
export type NewPokemon = Omit<Pokemon, "id">;
