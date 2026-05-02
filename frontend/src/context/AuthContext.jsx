import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

/**
 * AuthContext - "memoria global" que guarda quem esta logado.
 *
 * Sem isso, cada tela teria que saber sozinha se o usuario esta logado.
 * Com o Context, qualquer componente pode chamar useAuth() e descobrir.
 *
 * Como funciona:
 * 1. AuthProvider envolve a aplicacao toda (no main.jsx)
 * 2. Ele guarda o estado: user, token, funcoes de login/logout
 * 3. Qualquer componente faz: const { user, login } = useAuth();
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Quando a aplicacao abre, verifica se ja tem token salvo
  // (caso o usuario tenha recarregado a pagina)
  useEffect(() => {
    const tokenSalvo = localStorage.getItem("token");
    const userSalvo = localStorage.getItem("user");
    if (tokenSalvo && userSalvo) {
      setUser(JSON.parse(userSalvo));
    }
    setCarregando(false);
  }, []);

  async function login(email, senha) {
    const { data } = await api.post("/auth/login", { email, senha });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify({
      nomeCompleto: data.nomeCompleto,
      email: data.email,
    }));
    setUser({ nomeCompleto: data.nomeCompleto, email: data.email });
    return data;
  }

  async function cadastrar(dadosCadastro) {
    const { data } = await api.post("/auth/register", dadosCadastro);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify({
      nomeCompleto: data.nomeCompleto,
      email: data.email,
    }));
    setUser({ nomeCompleto: data.nomeCompleto, email: data.email });
    return data;
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, cadastrar, logout, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook customizado: facilita usar o contexto em qualquer componente
export function useAuth() {
  return useContext(AuthContext);
}
