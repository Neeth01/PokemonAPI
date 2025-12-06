// src/services/authentificationService.ts

const API_URL = "http://localhost:8000/api";

class AuthentificationService {
  static async login(email: string, password: string): Promise<string> {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      throw new Error("Identifiants invalides");
    }

    const data = (await res.json()) as { token?: string };

    if (!data.token) {
      throw new Error("Token manquant dans la réponse API");
    }

    localStorage.setItem("token", data.token);
    return data.token;
  }

  static logout() {
    localStorage.removeItem("token");
  }

  static isLoggedIn(): boolean {
    return !!localStorage.getItem("token");
  }

  static getToken(): string | null {
    return localStorage.getItem("token");
  }
}

export default AuthentificationService;
