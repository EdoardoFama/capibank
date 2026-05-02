import api from "./api";

/**
 * services.js - centraliza as chamadas ao backend.
 *
 * Em vez de cada tela escrever api.get("/contas/me"), criamos
 * funcoes nomeadas como contasService.listarMinhas(). Vantagens:
 * - Se a URL mudar, mudo num lugar so.
 * - Codigo das telas fica mais limpo.
 * - Facil de mockar para testes.
 */

export const contasService = {
  listarMinhas: () => api.get("/contas/me").then((r) => r.data),
  criarPoupanca: () => api.post("/contas/poupanca").then((r) => r.data),
};

export const transacoesService = {
  depositar: (contaId, valor) =>
    api.post("/depositos", { contaId, valor }).then((r) => r.data),

  transferir: (contaOrigemId, numeroContaDestino, valor, descricao) =>
    api
      .post("/transferencias", {
        contaOrigemId,
        numeroContaDestino,
        valor,
        descricao,
      })
      .then((r) => r.data),

  extrato: (contaId) =>
    api.get(`/extrato/${contaId}`).then((r) => r.data),
};

export const cartoesService = {
  listarPorConta: (contaId) =>
    api.get(`/cartoes/conta/${contaId}`).then((r) => r.data),

  criar: (contaId, limite) =>
    api.post("/cartoes", { contaId, limite }).then((r) => r.data),

  bloquear: (cartaoId) =>
    api.post(`/cartoes/${cartaoId}/bloquear`).then((r) => r.data),

  desbloquear: (cartaoId) =>
    api.post(`/cartoes/${cartaoId}/desbloquear`).then((r) => r.data),

  cancelar: (cartaoId) =>
    api.delete(`/cartoes/${cartaoId}`).then((r) => r.data),
};

export const poupancaService = {
  aplicarRendimento: () =>
    api.post("/poupanca/aplicar-rendimento").then((r) => r.data),

  simular: (contaId, meses = 12) =>
    api
      .get(`/poupanca/simular/${contaId}`, { params: { meses } })
      .then((r) => r.data),
};
