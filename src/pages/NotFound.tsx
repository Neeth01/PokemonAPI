import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="text-center text-white py-16">
      <h1 className="text-5xl font-bold text-pink-500 mb-6">Erreur 404</h1>
      <p className="mb-8">Cette page n&apos;existe pas...</p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-2 bg-pink-600 rounded-lg hover:bg-pink-700"
      >
        Retour à l&apos;accueil
      </button>
    </div>
  );
}
