// src/components/PokemonForm.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPokemon, updatePokemon } from "../services/pokemonService";

type Pokemon = {
  id?: number;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: string[];
};

type Props = {
  pokemon?: Pokemon;
  isEdit?: boolean;
};

const allTypes = [
  "Feu",
  "Eau",
  "Plante",
  "Electrik",
  "Insecte",
  "Poison",
  "Normal",
  "Vol",
  "Fée",
];

export default function PokemonForm({ pokemon, isEdit }: Props) {
  const [form, setForm] = useState<Pokemon>(
    pokemon || { name: "", hp: 0, cp: 0, picture: "", types: [] }
  );
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "hp" || name === "cp") {
      setForm({ ...form, [name]: Number(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setForm((prev) => {
      if (checked) {
        return { ...prev, types: [...prev.types, value] };
      } else {
        return { ...prev, types: prev.types.filter((t) => t !== value) };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit && form.id) {
        await updatePokemon(form.id, form);
      } else {
        await createPokemon(form);
      }
      navigate("/pokemons");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      alert("Impossible d’enregistrer le Pokémon.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-black/70 border border-pink-500/60 rounded-2xl p-6 shadow-xl shadow-black/60"
    >
      <h2 className="text-2xl font-extrabold mb-5 text-center">
        {isEdit ? "Modifier un Pokémon" : "Ajouter un Pokémon"}
      </h2>

      <label className="block mb-2 text-sm font-medium">Nom</label>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        className="w-full bg-black border border-cyan-400/60 rounded-xl px-3 py-2 mb-4 focus:outline-none focus:border-pink-400"
      />

      <label className="block mb-2 text-sm font-medium">HP</label>
      <input
        name="hp"
        type="number"
        value={form.hp}
        onChange={handleChange}
        className="w-full bg-black border border-cyan-400/60 rounded-xl px-3 py-2 mb-4 focus:outline-none focus:border-pink-400"
      />

      <label className="block mb-2 text-sm font-medium">CP</label>
      <input
        name="cp"
        type="number"
        value={form.cp}
        onChange={handleChange}
        className="w-full bg-black border border-cyan-400/60 rounded-xl px-3 py-2 mb-4 focus:outline-none focus:border-pink-400"
      />

      <label className="block mb-2 text-sm font-medium">Image (URL)</label>
      <input
        name="picture"
        value={form.picture}
        onChange={handleChange}
        className="w-full bg-black border border-cyan-400/60 rounded-xl px-3 py-2 mb-4 focus:outline-none focus:border-pink-400"
      />

      <fieldset className="mb-6">
        <legend className="block mb-2 text-sm font-medium">Types</legend>
        <div className="grid grid-cols-2 gap-2">
          {allTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                value={type}
                checked={form.types.includes(type)}
                onChange={handleTypeChange}
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="w-full py-2 bg-gradient-to-r from-pink-500 to-cyan-400 text-black font-bold rounded-xl uppercase tracking-widest hover:scale-105 transition-transform"
      >
        {isEdit ? "Enregistrer" : "Ajouter"}
      </button>
    </form>
  );
}
