// src/components/PokemonForm.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Pokemon, PokemonPayload } from "../services/pokemonService";
import { createPokemon, updatePokemon } from "../services/pokemonService";

type Props = {
  pokemon?: Pokemon;
  isEdit?: boolean;
};

type FormState = PokemonPayload & { id?: number };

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
  const [form, setForm] = useState<FormState>(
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
      }
      return { ...prev, types: prev.types.filter((t) => t !== value) };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit && form.id !== undefined) {
        const { id, ...payload } = form;
        await updatePokemon(id, payload);
      } else {
        await createPokemon(form);
      }
      navigate("/pokemons");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      alert("Impossible d'enregistrer le Pokémon.");
    }
  };

  return (
    <form className="page" onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      <h1>{isEdit ? "Modifier un Pokémon" : "Ajouter un Pokémon"}</h1>

      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <div>
          <label>Nom</label>
          <input
            style={{ width: "100%", marginTop: "0.25rem" }}
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>HP</label>
          <input
            style={{ width: "100%", marginTop: "0.25rem" }}
            type="number"
            name="hp"
            value={form.hp}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>CP</label>
          <input
            style={{ width: "100%", marginTop: "0.25rem" }}
            type="number"
            name="cp"
            value={form.cp}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Image (URL)</label>
          <input
            style={{ width: "100%", marginTop: "0.25rem" }}
            name="picture"
            value={form.picture}
            onChange={handleChange}
          />
        </div>

        <fieldset style={{ marginTop: "0.75rem" }}>
          <legend>Types</legend>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "0.5rem",
              marginTop: "0.5rem",
            }}
          >
            {allTypes.map((type) => (
              <label
                key={type}
                style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
              >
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
          className="btn btn-primary add-pokemon-btn"
          style={{ display: "block", width: "100%" }}
        >
          {isEdit ? "Enregistrer" : "Ajouter"}
        </button>
      </div>
    </form>
  );
}
