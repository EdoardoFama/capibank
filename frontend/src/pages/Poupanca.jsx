import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import useContas from "../hooks/useContas";
import { contasService, poupancaService } from "../api/services";
import { formatarMoeda, formatarNumeroConta } from "../utils/formatters";

const TAXA_MENSAL = 0.005; // 0,5% - mesmo do backend

/**
 * Tela da Poupanca.
 *
 * Funcionalidades:
 *  - Mostra a poupanca atual do usuario (se nao tiver, oferece criar)
 *  - Simulador interativo: usuario escolhe quantos meses, ve projecao
 *  - Botao "Aplicar rendimento mensal" (em apps reais seria automatico)
 *
 * Conceitos novos:
 *  - useMemo: calcula a simulacao SEM precisar fazer requisicao a cada digitada.
 *    So recalcula se "meses" ou "saldo" mudarem.
 *  - Estado derivado: rendimentoTotal e calculado a partir de outros valores.
 *  - Formula de juros compostos: M = C * (1 + i)^t
 *
 * Por que ter calculo no front + endpoint /poupanca/simular no backend?
 *  - Front: feedback instantaneo, sem espera. Slider mexe -> grafico atualiza.
 *  - Backend: a "fonte da verdade", se a taxa mudar e so trocar la.
 *    Aqui usamos o calculo local pelo simulador, mas poderiamos chamar a API.
 */
export default function Poupanca() {
  const { contas, carregando, erro: erroContas, recarregar } = useContas();

  const [meses, setMeses] = useState(12);
  const [aplicando, setAplicando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  // Encontra a poupanca do usuario (no maximo uma por usuario)
  const poupanca = contas.find((c) => c.tipo === "POUPANCA");

  // Calculo local de juros compostos com useMemo.
  // - Sem useMemo: recalcularia a cada render (toda vez que digitar no input)
  // - Com useMemo: so recalcula quando meses ou saldo mudam de verdade
  const simulacao = useMemo(() => {
    const saldoAtual = Number(poupanca?.saldo || 0);
    if (saldoAtual === 0) return { saldoEstimado: 0, rendimentoTotal: 0 };

    // Formula de juros compostos: M = C * (1 + i)^t
    const fator = Math.pow(1 + TAXA_MENSAL, meses);
    const saldoEstimado = saldoAtual * fator;
    return {
      saldoEstimado,
      rendimentoTotal: saldoEstimado - saldoAtual,
    };
  }, [meses, poupanca?.saldo]);

  async function aplicarRendimento() {
    setAplicando(true);
    setMensagem("");
    setErro("");
    try {
      const data = await poupancaService.aplicarRendimento();
      setMensagem(`✅ ${data.mensagem}. Contas atualizadas: ${data.contasAtualizadas}`);
      recarregar(); // atualiza saldo na tela
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao aplicar rendimento");
    } finally {
      setAplicando(false);
    }
  }

  async function criarPoupanca() {
    try {
      await contasService.criarPoupanca();
      recarregar();
    } catch (err) {
      alert(err.response?.data?.message || "Erro ao criar poupanca");
    }
  }

  // Tela quando ainda nao tem poupanca
  if (!carregando && !poupanca) {
    return (
      <Layout>
        <div className="bg-white rounded-2xl shadow-md p-8 text-center max-w-2xl mx-auto">
          <div className="text-5xl mb-3">🐷</div>
          <h2 className="text-xl font-bold text-amber-800 mb-2">
            Voce ainda nao tem poupanca
          </h2>
          <p className="text-stone-600 mb-6">
            Abra agora e comece a render 0,5% ao mes em juros compostos.
          </p>
          <button
            onClick={criarPoupanca}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-2.5 rounded-lg"
          >
            Abrir conta poupanca
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
            Poupanca 🐷
          </h2>
          <p className="text-stone-600 text-sm">Simule e veja seu dinheiro crescer.</p>
        </div>

        {erroContas && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {erroContas}
          </div>
        )}

        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {erro}
          </div>
        )}

        {mensagem && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg mb-4">
            {mensagem}
          </div>
        )}

        {carregando ? (
          <p className="text-stone-500 text-center py-8">Carregando...</p>
        ) : (
          <>
            {/* Card grande da poupanca */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider opacity-90">POUPANCA</p>
                  <p className="text-xs opacity-80 mt-1">
                    Ag {poupanca.agencia} · CC {formatarNumeroConta(poupanca.numero)}
                  </p>
                </div>
                <span className="text-3xl">🐷</span>
              </div>
              <p className="text-xs opacity-80">Saldo atual</p>
              <p className="text-4xl font-bold mt-1">{formatarMoeda(poupanca.saldo)}</p>
              <p className="text-xs opacity-80 mt-2">Rende 0,5% ao mes (juros compostos)</p>
            </div>

            {/* Simulador */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
              <h3 className="font-bold text-emerald-800 mb-4 flex items-center gap-2">
                🧮 Simulador de rendimento
              </h3>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-stone-700">
                    Periodo de aplicacao
                  </label>
                  <span className="text-sm font-bold text-emerald-700">
                    {meses} {meses === 1 ? "mes" : "meses"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="120"
                  value={meses}
                  onChange={(e) => setMeses(Number(e.target.value))}
                  className="w-full accent-emerald-700"
                />
                <div className="flex justify-between text-[11px] text-stone-400 mt-1">
                  <span>1 mes</span>
                  <span>10 anos</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="bg-stone-50 rounded-xl p-4">
                  <p className="text-xs text-stone-500">Saldo hoje</p>
                  <p className="text-xl font-bold text-stone-700">
                    {formatarMoeda(poupanca.saldo)}
                  </p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                  <p className="text-xs text-emerald-700">Saldo estimado</p>
                  <p className="text-xl font-bold text-emerald-800">
                    {formatarMoeda(simulacao.saldoEstimado)}
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-amber-50 rounded-xl p-4 text-center">
                <p className="text-xs text-amber-700">Rendimento total no periodo</p>
                <p className="text-2xl font-bold text-amber-800">
                  + {formatarMoeda(simulacao.rendimentoTotal)}
                </p>
                <p className="text-[11px] text-amber-700 mt-1">
                  M = C × (1 + 0,005)^{meses}
                </p>
              </div>
            </div>

            {/* Aplicar rendimento manualmente */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                ⚡ Aplicar rendimento agora
              </h3>
              <p className="text-sm text-stone-600 mb-4">
                Em ambiente real, isso e feito automaticamente todo dia 1.
                Para fins didaticos, voce pode disparar manualmente para simular a
                passagem de 1 mes.
              </p>
              <button
                onClick={aplicarRendimento}
                disabled={aplicando || Number(poupanca.saldo) === 0}
                className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
              >
                {aplicando
                  ? "Aplicando..."
                  : Number(poupanca.saldo) === 0
                  ? "Deposite saldo na poupanca primeiro"
                  : "Aplicar 1 mes de rendimento"}
              </button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
