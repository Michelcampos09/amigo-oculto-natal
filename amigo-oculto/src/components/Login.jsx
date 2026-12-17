import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  salvarSessaoAdmin,
  useSessaoAdmin,
  verificarCredenciaisAdmin,
} from "../hooks/useSessaoAdmin";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import AvisoFeedback from "./AvisoFeedback";
import { IconePinheiroEstrela } from "./IconesNatal";

export default function Login() {
  const navigate = useNavigate();
  const { sessao } = useSessaoAdmin();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(null);

  if (sessao) {
    return <Navigate to="/admin" replace />;
  }

  function handleLogin(e) {
    e.preventDefault();

    const usuarioLimpo = usuario.trim();

    if (!usuarioLimpo || !senha) {
      setErro({
        titulo: "Preencha seus dados",
        texto: "Informe o usuário e a senha de administrador para entrar.",
      });
      return;
    }

    if (!verificarCredenciaisAdmin(usuarioLimpo, senha)) {
      setErro({
        titulo: "Não foi possível entrar",
        texto: "Usuário ou senha incorretos. Confira os dados e tente novamente.",
      });
      return;
    }

    salvarSessaoAdmin();
    navigate("/admin", { replace: true });
  }

  return (
    <div className="pagina-natal">
      <AmbienteNatal />

      <main className="conteudo-principal conteudo-login">
        <header className="convite-cabecalho">
          <div className="convite-moldura">
            <IconePinheiroEstrela />
            <p className="convite-selo">Natal da Família Campos</p>
            <h1 className="convite-titulo">Área da Organização</h1>
            <p className="convite-subtitulo">
              Entre com o usuário e a senha de administrador para gerenciar a
              lista de participantes e observações.
            </p>
          </div>
        </header>

        <section
          className="cartao-secao cartao-login"
          aria-labelledby="titulo-login"
        >
          <h2 id="titulo-login" className="sr-only">
            Login de administrador
          </h2>

          <form onSubmit={handleLogin} noValidate className="formulario-cadastro">
            <div className="passo-bloco">
              <label htmlFor="campo-usuario" className="passo-titulo">
                E-mail ou usuário
              </label>
              <input
                id="campo-usuario"
                type="text"
                autoComplete="username"
                maxLength={120}
                className="campo-texto"
                placeholder="admin"
                value={usuario}
                onChange={(e) => {
                  setUsuario(e.target.value);
                  if (erro) setErro(null);
                }}
              />
            </div>

            <div className="passo-bloco">
              <label htmlFor="campo-senha" className="passo-titulo">
                Senha
              </label>
              <input
                id="campo-senha"
                type="password"
                autoComplete="current-password"
                maxLength={128}
                className="campo-texto"
                placeholder="admin"
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  if (erro) setErro(null);
                }}
              />
            </div>

            {erro && (
              <AvisoFeedback
                tipo="erro"
                titulo={erro.titulo}
                texto={erro.texto}
                aoFechar={() => setErro(null)}
              />
            )}

            <button type="submit" className="botao-principal">
              Entrar na organização
            </button>
          </form>

          <div className="rodape-login">
            <Link to="/" className="link-voltar-inicio">
              ← Voltar para a página inicial
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
