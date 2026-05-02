import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CapybaraLogo from "../components/CapybaraLogo";

/**
 * Tela de Cadastro.
 *
 * Mesma logica do Login, mas com mais campos.
 *
 * Detalhe importante: usei um unico useState com objeto para evitar
 * 4 useState separados (um para cada campo). Esse padrao e bem comum:
 *
 *   const [form, setForm] = useState({ nomeCompleto: "", cpf: "", ... })
 *   onChange={(e) => setForm({ ...form, nomeCompleto: e.target.value })}
 *
 * O "...form" copia tudo que ja tinha e sobrescreve so o campo alterado.
 */
export default function Cadastro() {
  const [form, setForm] = useState({
    nomeCompleto: "",
    cpf: "",
    email: "",
    senha: "",
  });
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const { cadastrar } = useAuth();
  const navigate = useNavigate();

  function atualizarCampo(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      await cadastrar(form);
      navigate("/dashboard");
    } catch (err) {
      const data = err.response?.data;
      let msg = data?.message || "Erro ao cadastrar";
      // Se vier validation error com camposInvalidos, mostra eles
      if (data?.camposInvalidos) {
        msg = Object.entries(data.camposInvalidos)
          .map(([campo, erro]) => `${campo}: ${erro}`)
          .join(", ");
      }
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-emerald-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <CapybaraLogo size={70} />
          <h1 className="text-2xl font-bold text-emerald-800 mt-2">Criar conta CapiBank</h1>
          <p className="text-amber-700 text-sm">Bem-vindo ao bando!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Nome completo</label>
            <input
              type="text"
              value={form.nomeCompleto}
              onChange={(e) => atualizarCampo("nomeCompleto", e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="Joao da Silva"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">CPF</label>
            <input
              type="text"
              value={form.cpf}
              onChange={(e) => atualizarCampo("cpf", e.target.value.replace(/\D/g, ""))}
              required
              maxLength={11}
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="12345678900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => atualizarCampo("email", e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Senha</label>
            <input
              type="password"
              value={form.senha}
              onChange={(e) => atualizarCampo("senha", e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              placeholder="Minimo 6 caracteres"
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
            {carregando ? "Criando conta..." : "Cadastrar"}
          </button>
        </form>

        <p className="text-center text-stone-600 text-sm mt-6">
          Ja tem conta?{" "}
          <Link to="/login" className="text-emerald-700 font-semibold hover:underline">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}
