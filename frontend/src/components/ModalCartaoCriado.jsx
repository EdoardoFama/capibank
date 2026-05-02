import { useState } from "react";
import CartaoVisual from "./CartaoVisual";

/**
 * Modal que aparece logo apos criar um cartao.
 *
 * Aqui o usuario VE pela unica vez:
 *   - Numero completo (16 digitos)
 *   - CVV (3 digitos)
 *
 * Por que modal?
 * Para forcar o usuario a parar e anotar antes de fechar.
 * Em apps reais, depois desse momento o numero so volta mascarado.
 *
 * Conceitos React aqui:
 * - Modal e "renderizacao condicional" - so aparece se cartaoCompleto existir
 * - Reusa o mesmo CartaoVisual mas com numero/cvv completos
 * - O "fundo escuro atras" e um div com bg-black/50 e position fixed
 * - Checkbox controlando o botao "Fechar" (so habilita apos confirmacao)
 */
export default function ModalCartaoCriado({ cartaoCompleto, onFechar }) {
  const [confirmou, setConfirmou] = useState(false);

  if (!cartaoCompleto) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">🎉</div>
          <h2 className="text-xl font-bold text-emerald-800">Cartao criado!</h2>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-3 mb-4 rounded">
          <p className="text-xs text-amber-900 font-semibold mb-1">⚠️ ATENCAO</p>
          <p className="text-xs text-amber-800">
            Anote agora o numero e CVV. Apos fechar esta janela, eles serao mascarados.
          </p>
        </div>

        <div className="flex justify-center mb-4">
          <CartaoVisual
            cartao={cartaoCompleto}
            numeroCompleto={cartaoCompleto.numero}
            cvvCompleto={cartaoCompleto.cvv}
          />
        </div>

        <p className="text-xs text-stone-500 text-center mb-4">
          Toque no 👁️ para ver/ocultar os dados sensiveis.
        </p>

        <label className="flex items-start gap-2 mb-4 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={confirmou}
            onChange={(e) => setConfirmou(e.target.checked)}
            className="mt-1"
          />
          <span>Anotei o numero e CVV em local seguro.</span>
        </label>

        <button
          onClick={onFechar}
          disabled={!confirmou}
          className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg transition-colors"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
