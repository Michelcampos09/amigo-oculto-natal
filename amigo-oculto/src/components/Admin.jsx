import { Navigate, useNavigate } from "react-router-dom";
import { limparSessaoAdmin, useSessaoAdmin } from "../hooks/useSessaoAdmin";
import AmigoOculto from "./AmigoOculto";

export default function Admin() {
  const navigate = useNavigate();
  const { sessao } = useSessaoAdmin();

  if (!sessao) {
    return <Navigate to="/login" replace />;
  }

  function encerrarSessao() {
    limparSessaoAdmin();
    navigate("/login", { replace: true });
  }

  return <AmigoOculto isAdmin={true} aoSair={encerrarSessao} saindo={false} />;
}
