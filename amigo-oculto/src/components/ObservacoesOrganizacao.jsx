import { useState } from "react";
import { TAMANHO_MAX_OBSERVACOES } from "../constants/categorias";
import AvisoFeedback from "./AvisoFeedback";
import { IconeRecado } from "./IconesNatal";

export default function ObservacoesOrganizacao({
  observacoes = "",
  carregando = false,
  erroCarregamento = "",
  isAdmin = false,
  salvando = false,
  feedback = null,
  aoFecharFeedback,
  aoSalvar,
  aoRecarregar,
}) {
  const [textoEditado, setTextoEditado] = useState(null);

  const valorAtual = textoEditado ?? observacoes;
  const haAlteracoes =
    textoEditado !== null && textoEditado.trim() !== observacoes.trim();

  async function handleSubmit(e) {
    e.preventDefault();
    if (salvando || carregando) return;

    const sucesso = await aoSalvar(valorAtual);
    if (sucesso) {
      setTextoEditado(null);
    }
  }

  return (
    <section
      className="cartao-secao cartao-observacoes"
      aria-labelledby="titulo-observacoes"
    >
      <div className="observacoes-cabecalho">
        <div className="participantes-titulo-grupo">
          <IconeRecado />
          <div>
            <h2 id="titulo-observacoes" className="secao-titulo">
              Observações da organização
            </h2>
            <p className="secao-subtitulo">
              {isAdmin
                ? "Escreva recados, datas ou combinados. Somente a organização pode editar, e toda a família poderá ler."
                : "Recados e combinados importantes para o nosso Amigo Oculto."}
            </p>
          </div>
        </div>
      </div>

      {isAdmin ? (
        <>
          {erroCarregamento && (
            <AvisoFeedback
              tipo="erro"
              texto={erroCarregamento}
              rotuloBotao="Tentar de novo"
              aoFechar={aoRecarregar}
            />
          )}

          <form onSubmit={handleSubmit} className="formulario-observacoes">
            <label htmlFor="campo-observacoes" className="sr-only">
              Observações da organização
            </label>
            <textarea
              id="campo-observacoes"
              className="campo-texto campo-observacoes"
              rows={4}
              maxLength={TAMANHO_MAX_OBSERVACOES}
              placeholder="Ex.: Nossa troca será no dia 24/12 após a ceia. Lembre-se de colocar o nome no pacote..."
              value={valorAtual}
              disabled={carregando || salvando}
              onChange={(e) => {
                setTextoEditado(e.target.value);
                if (feedback && aoFecharFeedback) {
                  aoFecharFeedback();
                }
              }}
            />

            <div className="observacoes-meta">
              <span className="observacoes-contador">
                {valorAtual.length}/{TAMANHO_MAX_OBSERVACOES} caracteres
              </span>
              {haAlteracoes && (
                <span className="observacoes-pendente">
                  Alterações ainda não salvas
                </span>
              )}
            </div>

            {feedback && (
              <AvisoFeedback
                tipo={feedback.tipo}
                titulo={feedback.titulo}
                texto={feedback.texto}
                rotuloBotao="Fechar"
                aoFechar={aoFecharFeedback}
              />
            )}

            <div className="observacoes-acoes">
              <button
                type="submit"
                className="botao-principal"
                disabled={salvando || carregando}
              >
                {salvando ? "Salvando observações..." : "Salvar observações"}
              </button>
              {haAlteracoes && (
                <button
                  type="button"
                  className="botao-cancelar"
                  disabled={salvando}
                  onClick={() => {
                    setTextoEditado(null);
                    if (aoFecharFeedback) {
                      aoFecharFeedback();
                    }
                  }}
                >
                  Descartar
                </button>
              )}
            </div>
          </form>
        </>
      ) : carregando ? (
        <p className="estado-lista">Carregando observações...</p>
      ) : observacoes.trim() ? (
        <div className="observacoes-leitura">
          <p className="observacoes-texto">{observacoes}</p>
        </div>
      ) : (
        <p className="observacoes-vazio">
          Nenhuma observação adicionada pela organização no momento.
        </p>
      )}
    </section>
  );
}
