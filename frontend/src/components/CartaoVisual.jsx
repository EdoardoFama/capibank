import { useState } from "react";
import { tituloStatusCartao } from "../utils/formatters";

/**
 * CartaoVisual - mostra um cartao com visual realista (estilo cartao de credito).
 *
 * Recebe via props:
 *   cartao         -> objeto vindo do backend (com numeroMascarado ou numero completo)
 *   numeroCompleto -> string opcional (so passamos quando acabou de ser criado)
 *   cvvCompleto    -> string opcional (idem)
 *
 * Conceitos React aqui:
 * - useState local: o estado do "olho" (mostrar/ocultar) so importa nesse componente
 * - Renderizacao condicional: o botao do "olho" so aparece se temos numero completo
 *
 * O cartao tem cores diferentes por status:
 *   ATIVO     -> verde
 *   BLOQUEADO -> cinza
 *   CANCELADO -> escuro/opaco
 */
export default function CartaoVisual({ cartao, numeroCompleto, cvvCompleto }) {
  const [mostrar, setMostrar] = useState(false);

  const corPorStatus = {
    ATIVO: "from-emerald-700 to-emerald-900",
    BLOQUEADO: "from-stone-500 to-stone-700",
    CANCELADO: "from-stone-700 to-stone-900 opacity-60",
  };

  // Numero a mostrar:
  // - se temos o completo (recem-criado) e o "olho" esta aberto, mostra completo
  // - caso contrario, mostra o mascarado (que ja vem do backend)
  const numeroExibido =
    mostrar && numeroCompleto
      ? numeroCompleto.match(/.{1,4}/g).join(" ") // separa em grupos de 4
      : cartao.numeroMascarado;

  const cvvExibido = mostrar && cvvCompleto ? cvvCompleto : "***";

  return (
    <div
      className={`bg-gradient-to-br ${corPorStatus[cartao.status]} text-white rounded-2xl shadow-lg p-6 w-full max-w-sm relative`}
    >
      {/* Cabecalho do cartao: marca + status */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-xs opacity-75 tracking-wider">CAPIBANK</p>
          <p className="text-[10px] opacity-60">Cartao Virtual</p>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-1 rounded-full ${
            cartao.status === "ATIVO"
              ? "bg-white/20"
              : cartao.status === "BLOQUEADO"
              ? "bg-yellow-400/30"
              : "bg-red-400/30"
          }`}
        >
          {tituloStatusCartao(cartao.status)}
        </span>
      </div>

      {/* "Chip" decorativo */}
      <div className="w-10 h-7 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded mb-4"></div>

      {/* Numero do cartao */}
      <p className="text-lg sm:text-xl font-mono tracking-widest mb-4">
        {numeroExibido}
      </p>

      {/* Linha de baixo: nome, validade, CVV */}
      <div className="flex justify-between items-end text-sm">
        <div>
          <p className="text-[10px] opacity-60">TITULAR</p>
          <p className="font-semibold uppercase truncate max-w-[180px]">
            {cartao.nomeImpresso}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] opacity-60">VALIDADE</p>
          <p className="font-semibold">
            {new Date(cartao.validade).toLocaleDateString("pt-BR", {
              month: "2-digit",
              year: "2-digit",
            })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] opacity-60">CVV</p>
          <p className="font-semibold font-mono">{cvvExibido}</p>
        </div>
      </div>

      {/* Botao "olho" - so aparece quando temos o numero completo */}
      {numeroCompleto && (
        <button
          onClick={() => setMostrar(!mostrar)}
          className="absolute top-3 right-3 bg-white/20 hover:bg-white/30 rounded-full p-2 text-xs"
          title={mostrar ? "Ocultar dados" : "Mostrar dados"}
        >
          {mostrar ? "🙈" : "👁️"}
        </button>
      )}
    </div>
  );
}
