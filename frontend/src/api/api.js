import axios from "axios";

/**
 * Cliente HTTP centralizado.
 *
 * O baseURL aponta para o backend Spring Boot (rodando em localhost:8080).
 * Em vez de digitar a URL completa em cada requisicao, usamos: api.post("/auth/login")
 *
 * O interceptor abaixo adiciona automaticamente o token JWT no header
 * Authorization de toda requisicao - assim nao precisamos lembrar de colocar
 * em cada chamada.
 */
const api = axios.create({
  baseURL: "http://localhost:8080",
});

// Antes de cada requisicao, anexa o token JWT (se existir no localStorage)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Quando uma resposta vem com 401/403 (token expirado/invalido),
// limpa o token e manda o usuario pra tela de login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // Evita loop se ja estiver na tela de login
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
