import { useState, useEffect, useCallback } from "react";
import api from "../api/api";

/**
 * Hook customizado para carregar e gerenciar as contas do usuario logado.
 *
 * Conceito: hooks customizados sao funcoes JavaScript que comecam com "use"
 * e usam outros hooks (useState, useEffect, etc). Eles permitem reaproveitar
 * logica entre componentes diferentes.
 *
 * Como usar em qualquer pagina:
 *   const { contas, carregando, erro, recarregar } = useContas();
 *
 * Vantagem: Dashboard, Transferencia e Deposito vao usar esse mesmo hook,
 * sem precisar duplicar a logica de fetch.
 */
export default function useContas() {
  const [contas, setContas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // useCallback evita criar uma nova funcao a cada render.
  // Importante quando essa funcao vai ser usada em useEffect ou passada como prop.
  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      const { data } = await api.get("/contas/me");
      setContas(data);
    } catch (err) {
      setErro(err.response?.data?.message || "Erro ao carregar contas");
    } finally {
      setCarregando(false);
    }
  }, []);

  // useEffect com array de dependencias [recarregar] = roda quando o componente monta
  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { contas, carregando, erro, recarregar };
}
