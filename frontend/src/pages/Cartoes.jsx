import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import CartaoVisual from "../components/CartaoVisual";
import ModalCartaoCriado from "../components/ModalCartaoCriado";
import useContas from "../hooks/useContas";
import { cartoesService } from "../api/services";
import { formatarMoeda, formatarNumeroConta } from "../utils/formatters";

/**
 * Tela de Cartoes Virtuais.
 *
 * Funcionalidades:
 *  - Lista os cartoes da conta corrente selecionada
 *  - Cria novo cartao (mostra modal com dados sensiveis)
 *  - Bloquear / Desbloquear / Cancelar
 *
 * Conceitos novos:
 *  - useEffect com dependencia: o segundo useEffect roda toda vez que
 *    contaSelecionadaId muda - assim recarregamos cartoes ao trocar de conta.
 *  - Estado para modal: cartaoCriado guarda o cartao recem-criado.
 *    Quando setado, o modal aparece automaticamente.
 *  - .filter() para listar so contas correntes (poupanca nao tem cartao)
 */
export default function Cartoes() {
  const { contas, carregando: carregandoContas } = useContas();

  // So conta corrente pode ter cartao - filtramos antes
  const correntes = contas.filter((c) => c.tipo === "CORRENTE");

  const [contaSelecionadaId, setContaSelecionadaId] = useState("");
  const [cartoes, setCartoes] = useState([]);
  const [carregandoCartoes, setCarregandoCartoes] = useState(false);
  const [erro, setErro] = useState("");

  // Form de criar cartao
  const [limite, setLimite] = useState("1000");
  const [criando, setCriando] = useState(false);

  // Cartao recem-criado (mostra modal)
  const [cartaoCriado, setCartaoCriado] = useState(null);

  // Quando as contas carregam, seleciona a primeira corrente automaticamente
  useEffect(() => {
    if (correntes.length > 0 && !contaSelecionadaId) {
      setContaSelecionadaId(String(correntes[0].id));
    }
  }, [correntes, contaSelecionadaId]);

  // Recarrega cartoes quando muda a conta
  useEffect(() => {
    if (!contaSelecionadaId) return;
    carregarCartoes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contaSelecionadaId]);

  async function carregarCartoes() {
    try {
      setCarregandoCartoes(true);
      setErro("");
      const data = await cartoesService.listarPorConta(contaSelecionadaId);
      setCartoes(data);
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao carregar cartoes");
    } finally {
      setCarregandoCartoes(false);
    }
  }

  async function criarCartao(e) {
    e.preventDefault();
    setCriando(true);
    setErro("");
    try {
      const data = await cartoesService.criar(
        Number(contaSelecionadaId),
        parseFloat(limite)
      );
      setCartaoCriado(data); // abre o modal automaticamente
      carregarCartoes(); // recarrega a lista
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao criar cartao");
    } finally {
      setCriando(false);
    }
  }

  async function bloquear(id) {
    try {
      await cartoesService.bloquear(id);
      carregarCartoes();
    } catch (err) {
      alert(err.response?.data?.message || "Erro ao bloquear");
    }
  }

  async function desbloquear(id) {
    try {
      await cartoesService.desbloquear(id);
      carregarCartoes();
    } catch (err) {
      alert(err.response?.data?.message || "Erro ao desbloquear");
    }
  }

  async function cancelar(id) {
    if (!window.confirm("Cancelar este cartao? Essa acao e permanente.")) return;
    try {
      await cartoesService.cancelar(id);
      carregarCartoes();
    } catch (err) {
      alert(err.response?.data?.message || "Erro ao cancelar");
    }
  }

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
          Cartoes 💳
        </h2>
        <p className="text-stone-600 text-sm">
          Gerencie seus cartoes virtuais. Apenas conta corrente pode emitir cartoes.
        </p>
      </div>

      {/* Seletor de conta */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
        <label className="block text-sm font-medium text-stone-700 mb-1">Conta</label>
        {carregandoContas ? (
          <p className="text-stone-500">Carregando...</p>
        ) : correntes.length === 0 ? (
          <p className="text-stone-500 text-sm">Nenhuma conta corrente disponivel.</p>
        ) : (
          <select
            value={contaSelecionadaId}
            onChange={(e) => setContaSelecionadaId(e.target.value)}
            className="w-full px-4 py-2 border-2 border-emerald-500 rounded-lg outline-none bg-white"
          >
            {correntes.map((c) => (
              <option key={c.id} value={c.id}>
                Conta Corrente - {formatarNumeroConta(c.numero)} - {formatarMoeda(c.saldo)}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Form de criar cartao */}
      {contaSelecionadaId && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-stone-700 mb-3">+ Criar novo cartao</h3>
          <form onSubmit={criarCartao} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="block text-xs text-stone-600 mb-1">Limite (minimo R$ 100)</label>
              <input
                type="number"
                step="0.01"
                min="100"
                value={limite}
                onChange={(e) => setLimite(e.target.value)}
                required
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={criando}
              className="self-end bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-300 text-white font-semibold px-6 py-2 rounded-lg whitespace-nowrap"
            >
              {criando ? "Criando..." : "Emitir cartao"}
            </button>
          </form>
        </div>
      )}

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
          {erro}
        </div>
      )}

      {/* Lista de cartoes */}
      <h3 className="text-lg font-semibold text-stone-700 mb-3">Seus cartoes</h3>

      {carregandoCartoes ? (
        <p className="text-stone-500 text-center py-8">Carregando cartoes...</p>
      ) : cartoes.length === 0 ? (
        <p className="text-stone-500 text-center py-8">
          Nenhum cartao emitido para esta conta ainda.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cartoes.map((c) => (
            <div key={c.id} className="flex flex-col items-center gap-3">
              <CartaoVisual cartao={c} />

              <div className="bg-white rounded-xl shadow-sm p-3 w-full max-w-sm space-y-2">
                <p className="text-xs text-stone-600">
                  Limite: <strong>{formatarMoeda(c.limite)}</strong>
                </p>
                <div className="flex gap-2">
                  {c.status === "ATIVO" && (
                    <button
                      onClick={() => bloquear(c.id)}
                      className="flex-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 text-xs font-semibold px-3 py-2 rounded-lg"
                    >
                      🔒 Bloquear
                    </button>
                  )}
                  {c.status === "BLOQUEADO" && (
                    <button
                      onClick={() => desbloquear(c.id)}
                      className="flex-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-semibold px-3 py-2 rounded-lg"
                    >
                      🔓 Desbloquear
                    </button>
                  )}
                  {c.status !== "CANCELADO" && (
                    <button
                      onClick={() => cancelar(c.id)}
                      className="flex-1 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-semibold px-3 py-2 rounded-lg"
                    >
                      🗑️ Cancelar
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de cartao recem-criado */}
      <ModalCartaoCriado
        cartaoCompleto={cartaoCriado}
        onFechar={() => setCartaoCriado(null)}
      />
    </Layout>
  );
}
