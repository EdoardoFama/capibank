import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CapybaraLogo from "./CapybaraLogo";

/**
 * Layout compartilhado por todas as telas autenticadas.
 *
 * Tem o header fixo no topo (logo + saudacao + sair) e renderiza
 * o conteudo da tela atual via {children}.
 *
 * Etapa 5.3: adicionados links "Cartoes" e "Poupanca" no menu.
 */
export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  // helper para destacar o link ativo
  const linkClasse = (path) => {
    const ativo = location.pathname === path;
    return `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      ativo
        ? "bg-emerald-700 text-white"
        : "text-stone-700 hover:bg-emerald-100"
    }`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-emerald-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <Link to="/dashboard" className="flex items-center gap-2">
            <CapybaraLogo size={42} />
            <div>
              <h1 className="text-lg font-bold text-emerald-800 leading-none">CapiBank</h1>
              <p className="text-[10px] text-amber-700 leading-tight">trankilo como capivara</p>
            </div>
          </Link>

          <nav className="flex items-center gap-1 flex-wrap">
            <Link to="/dashboard" className={linkClasse("/dashboard")}>Inicio</Link>
            <Link to="/transferir" className={linkClasse("/transferir")}>Transferir</Link>
            <Link to="/depositar" className={linkClasse("/depositar")}>Depositar</Link>
            <Link to="/extrato" className={linkClasse("/extrato")}>Extrato</Link>
            <Link to="/cartoes" className={linkClasse("/cartoes")}>Cartoes</Link>
            <Link to="/poupanca" className={linkClasse("/poupanca")}>Poupanca</Link>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-sm text-stone-700 hidden sm:inline">
              {user?.nomeCompleto?.split(" ")[0]}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm text-stone-600 hover:text-red-600 font-medium"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
