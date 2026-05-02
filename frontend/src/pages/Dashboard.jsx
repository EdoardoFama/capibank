import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "../components/Layout";
import ContaCard from "../components/ContaCard";
import useContas from "../hooks/useContas";
import { contasService } from "../api/services";
import { formatarMoeda } from "../utils/formatters";
import { useAuth } from "../context/AuthContext";

/**
 * Dashboard - tela inicial apos login.
 *
 * Mostra:
 * - Saudacao com primeiro nome
 * - Card de saldo total (soma de todas as contas)
 * - 5 botoes rapidos (transferir, depositar, extrato, cartoes, poupanca)
 * - Cards individuais de cada conta
 * - Botao para criar conta poupanca (se ainda nao tiver)
 *
 * Etapa 5.3: adicionados botoes para Cartoes e Poupanca.
 */
export default function Dashboard() {
  const { user } = useAuth();
  const { contas, carregando, erro, recarregar } = useContas();
  const [criandoPoupanca, setCriandoPoupanca] = useState(false);

  // Calculos derivados das contas
  const saldoTotal = contas.reduce((acc, c) => acc + Number(c.saldo), 0);
  const temPoupanca = contas.some((c) => c.tipo === "POUPANCA");

  async function criarPoupanca() {
    setCriandoPoupanca(true);
    try {
      await contasService.criarPoupanca();
      await recarregar();
    } catch (err) {
      alert(err.response?.data?.message || "Erro ao criar poupanca");
    } finally {
      setCriandoPoupanca(false);
    }
  }

  if (carregando) {
    return (
      <Layout>
        <div className="text-center text-stone-600 py-12">Carregando suas contas...</div>
      </Layout>
    );
  }

  if (erro) {
    return (
      <Layout>
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{erro}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Saudacao */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-emerald-900">
          Ola, {user?.nomeCompleto?.split(" ")[0]} 🦫
        </h2>
        <p className="text-stone-600">Aqui esta o resumo do seu dinheiro.</p>
      </div>

      {/* Card de saldo total */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <p className="text-sm text-stone-500 uppercase tracking-wide">Patrimonio total</p>
        <p className="text-4xl font-bold text-emerald-800 mt-1">{formatarMoeda(saldoTotal)}</p>
        <p className="text-xs text-stone-500 mt-1">Soma de todas as contas</p>
      </div>

      {/* Acoes rapidas - 5 botoes na etapa 5.3 */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
        <Link
          to="/transferir"
          className="bg-white hover:bg-emerald-50 border border-stone-200 rounded-xl p-4 text-center transition-colors"
        >
          <div className="text-2xl mb-1">💸</div>
          <p className="text-sm font-medium text-stone-700">Transferir</p>
        </Link>
        <Link
          to="/depositar"
          className="bg-white hover:bg-emerald-50 border border-stone-200 rounded-xl p-4 text-center transition-colors"
        >
          <div className="text-2xl mb-1">💰</div>
          <p className="text-sm font-medium text-stone-700">Depositar</p>
        </Link>
        <Link
          to="/extrato"
          className="bg-white hover:bg-emerald-50 border border-stone-200 rounded-xl p-4 text-center transition-colors"
        >
          <div className="text-2xl mb-1">📋</div>
          <p className="text-sm font-medium text-stone-700">Extrato</p>
        </Link>
        <Link
          to="/cartoes"
          className="bg-white hover:bg-emerald-50 border border-stone-200 rounded-xl p-4 text-center transition-colors"
        >
          <div className="text-2xl mb-1">💳</div>
          <p className="text-sm font-medium text-stone-700">Cartoes</p>
        </Link>
        <Link
          to="/poupanca"
          className="bg-white hover:bg-emerald-50 border border-stone-200 rounded-xl p-4 text-center transition-colors"
        >
          <div className="text-2xl mb-1">🐷</div>
          <p className="text-sm font-medium text-stone-700">Poupanca</p>
        </Link>
      </div>

      {/* Lista de contas */}
      <h3 className="text-lg font-semibold text-stone-700 mb-3">Suas contas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {contas.map((conta) => (
          <ContaCard key={conta.id} conta={conta} />
        ))}
      </div>

      {/* Botao criar poupanca - so se nao tiver */}
      {!temPoupanca && (
        <button
          onClick={criarPoupanca}
          disabled={criandoPoupanca}
          className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          {criandoPoupanca ? "Criando..." : "+ Abrir conta Poupanca"}
        </button>
      )}
    </Layout>
  );
}
