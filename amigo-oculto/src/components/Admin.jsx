import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useSessaoAdmin } from "../hooks/useSessaoAdmin";
import { supabase } from "../supabase";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import AmigoOculto from "./AmigoOculto";

export default function Admin() {
  const navigate = useNavigate();
  const { sessao, verificandoSessao } = useSessaoAdmin();
  const [saindo, setSaindo] = useState(false);

  if (verificandoSessao) {
    return (
      <div className="pagina-natal">
        <AmbienteNatal />
        <main className="conteudo-principal conteudo-login">
          <div className="cartao-secao cartao-carregando-sessao" role="status">
            <p className="estado-lista">
              Verificando acesso da organização...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (!sessao) {
    return <Navigate to="/login" replace />;
  }

  async function encerrarSessao() {
    if (saindo) return;
    setSaindo(true);

    try {
      if (supabase) {
        await supabase.auth.signOut();
      }
    } finally {
      setSaindo(false);
      navigate("/login", { replace: true });
    }
  }

  return <AmigoOculto isAdmin={true} aoSair={encerrarSessao} saindo={saindo} />;
}
