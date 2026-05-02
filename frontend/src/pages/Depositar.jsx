import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import useContas from "../hooks/useContas";
import api from "../api/api";
import { formatarMoeda, formatarNumeroConta, tituloTipoConta } from "../utils/formatters";

/**
 * Tela de Deposito.
 *
 * No mundo real um deposito so acontece via boleto, PIX ou banco fisico.
 * Aqui simulamos um deposito direto - util para testar o sistema.
 */
export default function Depositar() {
  const { contas, carregando } = useContas();
  const navigate = useNavigate();

  const [contaId, setContaId] = useState("");
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setEnviando(true);

    try {
      await api.post("/depositos", {
        contaId: Number(contaId),
        valor: parseFloat(valor),
      });
      setSucesso(`Deposito de ${formatarMoeda(valor)} realizado!`);
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao depositar");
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
        <h2 className="text-2xl font-bold text-emerald-900 mb-1">Deposito 💰</h2>
        <p className="text-stone-600 mb-6">Adicione saldo a uma das suas contas.</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Conta destino</label>
            <select
              value={contaId}
              onChange={(e) => setContaId(e.target.value)}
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
            <label className="block text-sm font-medium text-stone-700 mb-1">Valor</label>
            <input
              type="number"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              required
              step="0.01"
              min="0.01"
              className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="0,00"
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
            className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            {enviando ? "Depositando..." : "Confirmar deposito"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
