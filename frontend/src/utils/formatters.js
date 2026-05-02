/**
 * Helpers de formatacao usados em varias telas.
 *
 * Centralizar formatacao em um arquivo evita duplicar logica
 * e mantem o estilo consistente em toda a aplicacao.
 */

export function formatarMoeda(valor) {
  if (valor === null || valor === undefined) return "R$ 0,00";
  // Converte vindo string ou number, lidando com virgula decimal
  const num = typeof valor === "string" ? parseFloat(valor.replace(",", ".")) : Number(valor);
  return num.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function formatarDataHora(dataISO) {
  if (!dataISO) return "";
  const data = new Date(dataISO);
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatarNumeroConta(numero) {
  if (!numero) return "";
  // 12345678 -> 1234-5678 (visual mais bonito)
  if (numero.length === 8) {
    return `${numero.substring(0, 4)}-${numero.substring(4)}`;
  }
  return numero;
}

export function tituloTipoConta(tipo) {
  const mapa = {
    CORRENTE: "Conta Corrente",
    POUPANCA: "Poupanca",
  };
  return mapa[tipo] || tipo;
}

export function tituloTipoTransacao(tipo) {
  const mapa = {
    DEPOSITO: "Deposito",
    SAQUE: "Saque",
    TRANSFERENCIA_ENVIADA: "Transferencia enviada",
    TRANSFERENCIA_RECEBIDA: "Transferencia recebida",
    RENDIMENTO: "Rendimento",
  };
  return mapa[tipo] || tipo;
}

/**
 * Retorna um objeto com icone, cor e sinal (+/-) para apresentar
 * uma transacao no extrato com aparencia visual adequada.
 */
export function infoVisualTransacao(tipo) {
  const mapa = {
    DEPOSITO: { icone: "💰", cor: "text-emerald-700", sinal: "+" },
    SAQUE: { icone: "💵", cor: "text-red-700", sinal: "-" },
    TRANSFERENCIA_ENVIADA: { icone: "📤", cor: "text-red-700", sinal: "-" },
    TRANSFERENCIA_RECEBIDA: { icone: "📥", cor: "text-emerald-700", sinal: "+" },
    RENDIMENTO: { icone: "🌱", cor: "text-amber-700", sinal: "+" },
  };
  return mapa[tipo] || { icone: "•", cor: "text-stone-700", sinal: "" };
}

/**
 * Titulo amigavel para o status do cartao.
 */
export function tituloStatusCartao(status) {
  const mapa = {
    ATIVO: "Ativo",
    BLOQUEADO: "Bloqueado",
    CANCELADO: "Cancelado",
  };
  return mapa[status] || status;
}
