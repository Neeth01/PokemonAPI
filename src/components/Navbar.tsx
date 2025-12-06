// src/components/Navbar.tsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AuthentificationService from "../services/authentificationService";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(
    AuthentificationService.isLoggedIn()
  );
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const loggedIn = AuthentificationService.isLoggedIn();
    setIsAuthenticated(loggedIn);

    if (loggedIn) {
      const token = AuthentificationService.getToken();
      try {
        if (token) {
          const payloadBase64 = token.split(".")[1];
          const payloadJson = atob(payloadBase64);
          const payload = JSON.parse(payloadJson);
          setUsername(payload.username || payload.email || "User");
        }
      } catch {
        setUsername("User");
      }
    } else {
      setUsername(null);
    }
  }, [location]);

  const handleLogout = () => {
    AuthentificationService.logout();
    setIsAuthenticated(false);
    navigate("/login");
  };

  const isActive = (path: string) =>
    location.pathname === path ? "active" : "";

  return (
    <nav>
      <div className="brand">POKÉMON API</div>
      <ul>
        <li>
          <Link to="/pokemons" className={isActive("/pokemons")}>
            Pokémons
          </Link>
        </li>
        <li>
          <Link to="/about" className={isActive("/about")}>
            À propos
          </Link>
        </li>
        <li>
          <Link to="/contact" className={isActive("/contact")}>
            Contact
          </Link>
        </li>
      </ul>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {isAuthenticated && (
          <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
            👋 {username}
          </span>
        )}

        {isAuthenticated ? (
          <button onClick={handleLogout}>Déconnexion</button>
        ) : (
          <button onClick={() => navigate("/login")}>Connexion</button>
        )}
      </div>
    </nav>
  );
}
