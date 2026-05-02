import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CapybaraLogo from "../components/CapybaraLogo";

/**
 * Tela de Login.
 *
 * Conceitos do React aqui:
 * - useState: guarda o que o usuario digita (email, senha) e mensagens de erro
 * - useNavigate: redireciona programaticamente para outra rota
 * - useAuth: pega a funcao login() do contexto global
 * - onSubmit do form: dispara quando o usuario aperta Enter ou clica no botao
 *
 * Fluxo:
 * 1. Usuario digita email e senha
 * 2. Aperta "Entrar"
 * 3. Chama auth.login() -> bate no /auth/login do backend
 * 4. Se ok: salva token e redireciona pro dashboard
 * 5. Se erro: mostra mensagem
 */
export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); // impede o form de recarregar a pagina (comportamento padrao do HTML)
    setErro("");
    setCarregando(true);

    try {
      await login(email, senha);
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Erro ao fazer login";
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-emerald-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <CapybaraLogo size={90} />
          <h1 className="text-3xl font-bold text-emerald-800 mt-2">CapiBank</h1>
          <p className="text-amber-700 text-sm">Seu banco trankilo como capivara</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="••••••"
            />
          </div>

          {erro && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
              {erro}
            </div>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="text-center text-stone-600 text-sm mt-6">
          Ainda nao tem conta?{" "}
          <Link to="/cadastro" className="text-emerald-700 font-semibold hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}
