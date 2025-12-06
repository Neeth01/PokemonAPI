import { useState } from "react";

type Props = {
  onSearch: (name: string, type: string) => void;
  availableTypes: string[];
};

export default function PokemonSearch({ onSearch, availableTypes }: Props) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(name, type);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10"
    >
      <input
        type="text"
        placeholder="🔍 Rechercher un Pokémon..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="bg-black/60 border border-pink-500 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00ffe1] w-64 text-center"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="bg-black/60 border border-[#00ffe1] text-white rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
      >
        <option value="">Tous les types</option>
        {availableTypes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="px-6 py-2 bg-gradient-to-r from-[#ff0080] to-[#00ffe1] text-black font-bold rounded-xl uppercase tracking-widest hover:scale-105 transition-transform"
      >
        Filtrer
      </button>
    </form>
  );
}
