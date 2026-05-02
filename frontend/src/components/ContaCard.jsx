import { formatarMoeda, formatarNumeroConta, tituloTipoConta } from "../utils/formatters";

/**
 * Card visual de uma conta - reutilizado no Dashboard.
 *
 * Recebe a conta via props e renderiza um cartao bonito com cores
 * diferentes para corrente (verde) vs poupanca (amarelo).
 */
export default function ContaCard({ conta }) {
  const ehPoupanca = conta.tipo === "POUPANCA";

  // Tailwind: classes condicionais baseadas no tipo da conta
  const cardClasse = ehPoupanca
    ? "bg-gradient-to-br from-amber-400 to-amber-600"
    : "bg-gradient-to-br from-emerald-600 to-emerald-800";

  return (
    <div className={`${cardClasse} text-white rounded-2xl p-5 shadow-lg`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-wide opacity-80">
          {tituloTipoConta(conta.tipo)}
        </span>
        <span className="text-2xl">{ehPoupanca ? "🐷" : "💚"}</span>
      </div>

      <p className="text-xs opacity-80">Saldo disponivel</p>
      <p className="text-3xl font-bold mb-3">{formatarMoeda(conta.saldo)}</p>

      <div className="flex justify-between text-xs border-t border-white/20 pt-3">
        <div>
          <p className="opacity-70">Agencia</p>
          <p className="font-semibold">{conta.agencia}</p>
        </div>
        <div className="text-right">
          <p className="opacity-70">Conta</p>
          <p className="font-semibold">{formatarNumeroConta(conta.numero)}</p>
        </div>
      </div>
    </div>
  );
}
