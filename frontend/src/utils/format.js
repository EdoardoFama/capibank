/**
 * Formatadores reutilizaveis.
 * Centralizar formatacao evita inconsistencias visuais entre telas.
 */

export function formatarMoeda(valor) {
  if (valor === null || valor === undefined) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(valor));
}

export function formatarData(dataIso) {
  if (!dataIso) return "";
  const d = new Date(dataIso);
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatarNumeroConta(numero) {
  if (!numero) return "";
  // Formata 12345678 -> 1234-5678
  return numero.replace(/(\d{4})(\d{4})/, "$1-$2");
}
