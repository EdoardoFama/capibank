import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Componente que envolve rotas privadas.
 *
 * Como usar no App.jsx:
 *   <Route path="/dashboard" element={
 *     <ProtectedRoute><Dashboard /></ProtectedRoute>
 *   } />
 *
 * Se o usuario nao estiver logado, redireciona para /login.
 * Se estiver, renderiza o componente filho normalmente.
 *
 * O "children" e o JSX que esta dentro das tags - no exemplo, o <Dashboard />.
 */
export default function ProtectedRoute({ children }) {
  const { user, carregando } = useAuth();

  // Enquanto verifica se ha token salvo, mostra um loading
  if (carregando) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <p className="text-amber-900">Carregando...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
