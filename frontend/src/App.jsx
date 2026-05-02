import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Dashboard from "./pages/Dashboard";
import Transferir from "./pages/Transferir";
import Depositar from "./pages/Depositar";
import Extrato from "./pages/Extrato";
import Cartoes from "./pages/Cartoes";
import Poupanca from "./pages/Poupanca";

/**
 * App - rotas da aplicacao (versao final - etapa 5.3).
 *
 * Adicionadas nessa etapa:
 *   /cartoes   -> gerenciamento de cartoes virtuais
 *   /poupanca  -> simulador e rendimento da poupanca
 */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transferir"
            element={
              <ProtectedRoute>
                <Transferir />
              </ProtectedRoute>
            }
          />
          <Route
            path="/depositar"
            element={
              <ProtectedRoute>
                <Depositar />
              </ProtectedRoute>
            }
          />
          <Route
            path="/extrato"
            element={
              <ProtectedRoute>
                <Extrato />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cartoes"
            element={
              <ProtectedRoute>
                <Cartoes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/poupanca"
            element={
              <ProtectedRoute>
                <Poupanca />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
