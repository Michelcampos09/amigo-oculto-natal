import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useSessaoAdmin } from "../hooks/useSessaoAdmin";
import { supabase } from "../supabase";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import AvisoFeedback from "./AvisoFeedback";
import { IconePinheiroEstrela } from "./IconesNatal";

export default function Login() {
  const navigate = useNavigate();
  const { sessao, verificandoSessao } = useSessaoAdmin();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [entrando, setEntrando] = useState(false);
  const [erro, setErro] = useState(null);

  if (verificandoSessao) {
    return (
      <div className="pagina-natal">
        <AmbienteNatal />
        <main className="conteudo-principal conteudo-login">
          <div className="cartao-secao cartao-carregando-sessao" role="status">
            <p className="estado-lista">Verificando acesso...</p>
          </div>
        </main>
      </div>
    );
  }

  if (sessao) {
    return <Navigate to="/admin" replace />;
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (entrando) return;

    if (!supabase) {
      setErro({
        titulo: "Configuração indisponível",
        texto:
          "As variáveis de conexão com o banco não estão configuradas neste ambiente.",
      });
      return;
    }

    const emailLimpo = email.trim();

    if (!emailLimpo || !emailLimpo.includes("@") || !senha) {
      setErro({
        titulo: "Preencha seus dados",
        texto: "Informe um e-mail válido e a senha de administrador para entrar.",
      });
      return;
    }

    setEntrando(true);
    setErro(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: emailLimpo,
        password: senha,
      });

      if (error) {
        if (error.status === 429) {
          setErro({
            titulo: "Muitas tentativas seguidas",
            texto:
              "Aguarde alguns instantes antes de tentar entrar novamente.",
          });
          return;
        }

        setErro({
          titulo: "Não foi possível entrar",
          texto:
            "E-mail ou senha incorretos. Confira os dados e tente novamente.",
        });
        return;
      }

      navigate("/admin", { replace: true });
    } catch {
      setErro({
        titulo: "Erro de conexão",
        texto:
          "Não foi possível conectar ao serviço de autenticação. Tente novamente em instantes.",
      });
    } finally {
      setEntrando(false);
    }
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
              Entre com o e-mail e a senha de administrador para gerenciar a
              lista de participantes.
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
              <label htmlFor="campo-email" className="passo-titulo">
                E-mail
              </label>
              <input
                id="campo-email"
                type="email"
                autoComplete="email"
                maxLength={120}
                className="campo-texto"
                placeholder="admin@exemplo.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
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
                placeholder="Digite sua senha"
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

            <button
              type="submit"
              className="botao-principal"
              disabled={entrando}
            >
              {entrando ? "Entrando..." : "Entrar na organização"}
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
