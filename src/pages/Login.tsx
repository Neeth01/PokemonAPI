import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthentificationService from "../services/authentificationService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await AuthentificationService.login(email, password);
      navigate("/pokemons");
    } catch {
      setError("Identifiants incorrects 😢");
    }
  };

  return (
    <section className="min-h-[70vh] bg-black flex flex-col justify-center items-center text-white">
      <h1 className="text-4xl mb-8">Connexion</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-2xl w-[350px] flex flex-col gap-4 shadow-lg"
      >
        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:border-pink-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:border-pink-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="bg-pink-600 hover:bg-pink-700 py-2 rounded-lg font-bold transition"
        >
          Se connecter
        </button>
        {error && <p className="text-red-400 mt-2">{error}</p>}
      </form>
    </section>
  );
}
