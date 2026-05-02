import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import useContas from "../hooks/useContas";
import api from "../api/api";
import {
  formatarMoeda,
  formatarDataHora,
  formatarNumeroConta,
  tituloTipoConta,
  tituloTipoTransacao,
} from "../utils/formatters";

/**
 * Tela de Extrato.
 *
 * O usuario seleciona qual conta quer ver e a tela busca em /extrato/{id}.
 *
 * Conceito novo: useEffect com dependencia (contaSelecionada).
 * Toda vez que o usuario muda a conta no select, o efeito roda de novo
 * e busca as transacoes da nova conta.
 */
export default function Extrato() {
  const { contas, carregando: carregandoContas } = useContas();
  const [contaSelecionada, setContaSelecionada] = useState("");
  const [transacoes, setTransacoes] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  // Quando as contas carregam, seleciona a primeira automaticamente
  useEffect(() => {
    if (contas.length > 0 && !contaSelecionada) {
      setContaSelecionada(String(contas[0].id));
    }
  }, [contas, contaSelecionada]);

  // Quando muda a conta selecionada, busca o extrato dela
  useEffect(() => {
    if (!contaSelecionada) return;
    setCarregando(true);
    setErro("");
    api
      .get(`/extrato/${contaSelecionada}`)
      .then((res) => setTransacoes(res.data))
      .catch((err) => setErro(err.response?.data?.message || "Erro ao carregar extrato"))
      .finally(() => setCarregando(false));
  }, [contaSelecionada]);

  if (carregandoContas) {
    return (
      <Layout>
        <p className="text-center text-stone-600 py-12">Carregando contas...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <h2 className="text-2xl font-bold text-emerald-900 mb-4">Extrato 📋</h2>

      <div className="bg-white rounded-2xl shadow-md p-4 mb-4">
        <label className="block text-sm font-medium text-stone-700 mb-1">Conta</label>
        <select
          value={contaSelecionada}
          onChange={(e) => setContaSelecionada(e.target.value)}
          className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
        >
          {contas.map((c) => (
            <option key={c.id} value={c.id}>
              {tituloTipoConta(c.tipo)} - {formatarNumeroConta(c.numero)} -{" "}
              {formatarMoeda(c.saldo)}
            </option>
          ))}
        </select>
      </div>

      {carregando && (
        <p className="text-center text-stone-600 py-6">Carregando transacoes...</p>
      )}

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm mb-4">
          {erro}
        </div>
      )}

      {!carregando && transacoes.length === 0 && (
        <div className="bg-white rounded-2xl shadow-md p-8 text-center text-stone-500">
          Nenhuma transacao ainda nessa conta.
        </div>
      )}

      <div className="space-y-2">
        {transacoes.map((t) => (
          <ItemTransacao key={t.id} transacao={t} contaAtualNumero={getNumeroContaAtual(contas, contaSelecionada)} />
        ))}
      </div>
    </Layout>
  );
}

function getNumeroContaAtual(contas, contaId) {
  const c = contas.find((c) => String(c.id) === String(contaId));
  return c?.numero || "";
}

/**
 * Componente que representa uma linha de transacao.
 * Decide se foi entrada (+) ou saida (-) baseado no tipo e na conta atual.
 */
function ItemTransacao({ transacao, contaAtualNumero }) {
  const tipo = transacao.tipo;

  // Determina se eh credito ou debito do ponto de vista da conta atual
  const ehCredito =
    tipo === "DEPOSITO" ||
    tipo === "RENDIMENTO" ||
    tipo === "TRANSFERENCIA_RECEBIDA" ||
    (tipo === "TRANSFERENCIA_ENVIADA" && transacao.numeroContaDestino === contaAtualNumero);

  const corValor = ehCredito ? "text-emerald-700" : "text-red-600";
  const sinal = ehCredito ? "+" : "-";
  const icone = ehCredito ? "⬇️" : "⬆️";

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <div className="text-2xl">{icone}</div>
        <div>
          <p className="font-medium text-stone-800">{tituloTipoTransacao(tipo)}</p>
          <p className="text-xs text-stone-500">{formatarDataHora(transacao.dataHora)}</p>
          {transacao.descricao && (
            <p className="text-xs text-stone-600 italic mt-0.5">{transacao.descricao}</p>
          )}
        </div>
      </div>
      <div className={`text-right font-semibold ${corValor}`}>
        {sinal} {formatarMoeda(transacao.valor)}
      </div>
    </div>
  );
}
