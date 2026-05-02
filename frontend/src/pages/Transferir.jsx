import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import useContas from "../hooks/useContas";
import api from "../api/api";
import { formatarMoeda, formatarNumeroConta, tituloTipoConta } from "../utils/formatters";

/**
 * Tela de Transferencia.
 *
 * Bate no POST /transferencias do backend:
 *   { contaOrigemId, numeroContaDestino, valor, descricao }
 *
 * Conceito novo: select com options renderizadas via .map()
 * a partir das contas do usuario.
 */
export default function Transferir() {
  const { contas, carregando } = useContas();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    contaOrigemId: "",
    numeroContaDestino: "",
    valor: "",
    descricao: "",
  });
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  function atualizar(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setEnviando(true);

    try {
      const payload = {
        contaOrigemId: Number(form.contaOrigemId),
        numeroContaDestino: form.numeroContaDestino,
        valor: parseFloat(form.valor),
        descricao: form.descricao || null,
      };
      await api.post("/transferencias", payload);
      setSucesso("Transferencia realizada com sucesso! Redirecionando...");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao transferir");
    } finally {
      setEnviando(false);
    }
  }

  if (carregando) {
    return (
      <Layout>
        <p className="text-center text-stone-600 py-12">Carregando...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-emerald-900 mb-1">Nova transferencia 💸</h2>
        <p className="text-stone-600 mb-6">Envie dinheiro para outra conta CapiBank.</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Conta de origem
            </label>
            <select
              value={form.contaOrigemId}
              onChange={(e) => atualizar("contaOrigemId", e.target.value)}
              required
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
            >
              <option value="">Selecione...</option>
              {contas.map((c) => (
                <option key={c.id} value={c.id}>
                  {tituloTipoConta(c.tipo)} - {formatarNumeroConta(c.numero)} -{" "}
                  {formatarMoeda(c.saldo)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Numero da conta de destino
            </label>
            <input
              type="text"
              value={form.numeroContaDestino}
              onChange={(e) => atualizar("numeroContaDestino", e.target.value.replace(/\D/g, ""))}
              required
              maxLength={10}
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="Ex: 12345678"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Valor</label>
            <input
              type="number"
              value={form.valor}
              onChange={(e) => atualizar("valor", e.target.value)}
              required
              step="0.01"
              min="0.01"
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="0,00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Descricao <span className="text-stone-400">(opcional)</span>
            </label>
            <input
              type="text"
              value={form.descricao}
              onChange={(e) => atualizar("descricao", e.target.value)}
              maxLength={100}
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="Ex: Pagamento de aluguel"
            />
          </div>

          {erro && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
              {erro}
            </div>
          )}
          {sucesso && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-lg text-sm">
              {sucesso}
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            {enviando ? "Transferindo..." : "Confirmar transferencia"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
