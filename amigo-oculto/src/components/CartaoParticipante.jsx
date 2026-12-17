import { useState } from "react";
import { TAMANHO_MAX_OBSERVACOES } from "../constants/categorias";
import { IconeRecado } from "./IconesNatal";

export default function CartaoParticipante({
  participante,
  isAdmin,
  estaConfirmando,
  estaRemovendo,
  aoPedirConfirmacao,
  aoCancelarConfirmacao,
  aoConfirmarRemocao,
  estaEditandoObservacao,
  estaSalvandoObservacao,
  aoAbrirEdicaoObservacao,
  aoCancelarEdicaoObservacao,
  aoSalvarObservacao,
}) {
  const [rascunho, setRascunho] = useState("");

  const categoriasItem = Array.isArray(participante.categorias)
    ? participante.categorias
    : [];
  const observacoesTexto =
    typeof participante.observacoes === "string"
      ? participante.observacoes.trim()
      : "";

  async function handleSubmitObservacao(e) {
    e.preventDefault();
    if (estaSalvandoObservacao) return;

    await aoSalvarObservacao(participante, rascunho);
  }

  return (
    <li className="participante-card">
      <div className="participante-topo">
        <h3 className="participante-nome">{participante.nome}</h3>
        {isAdmin && !estaConfirmando && (
          <button
            type="button"
            className="botao-remover"
            onClick={() => aoPedirConfirmacao(participante.id)}
          >
            Remover
          </button>
        )}
      </div>

      <div className="participante-categorias">
        {categoriasItem.map((categoria, idx) => (
          <span
            key={`${participante.id}-${categoria}-${idx}`}
            className="badge-categoria"
          >
            {categoria}
          </span>
        ))}
      </div>

      {!isAdmin && observacoesTexto && (
        <div className="participante-observacoes">
          <div className="participante-observacoes-topo">
            <IconeRecado pequena />
            <span className="participante-observacoes-rotulo">Observações</span>
          </div>
          <p className="participante-observacoes-texto">{observacoesTexto}</p>
        </div>
      )}

      {isAdmin && !estaEditandoObservacao && (
        observacoesTexto ? (
          <div className="participante-observacoes">
            <div className="participante-observacoes-cabecalho">
              <div className="participante-observacoes-topo">
                <IconeRecado pequena />
                <span className="participante-observacoes-rotulo">
                  Observações
                </span>
              </div>
              <button
                type="button"
                className="botao-observacao-acao"
                onClick={() => {
                  setRascunho(observacoesTexto);
                  aoAbrirEdicaoObservacao(participante.id);
                }}
              >
                Editar observação
              </button>
            </div>
            <p className="participante-observacoes-texto">{observacoesTexto}</p>
          </div>
        ) : (
          <div className="participante-observacoes-vazio">
            <button
              type="button"
              className="botao-adicionar-observacao"
              onClick={() => {
                setRascunho("");
                aoAbrirEdicaoObservacao(participante.id);
              }}
            >
              + Adicionar observação (tamanho, marca, detalhes)
            </button>
          </div>
        )
      )}

      {isAdmin && estaEditandoObservacao && (
        <form
          onSubmit={handleSubmitObservacao}
          className="editor-observacao-participante"
        >
          <label
            htmlFor={`observacao-${participante.id}`}
            className="editor-observacao-rotulo"
          >
            Observações sobre {participante.nome}
          </label>
          <textarea
            id={`observacao-${participante.id}`}
            className="campo-texto campo-observacao-participante"
            rows={3}
            maxLength={TAMANHO_MAX_OBSERVACOES}
            placeholder="Ex.: Camisa tamanho M, calçado 40, marca preferida, cores que gosta..."
            value={rascunho}
            disabled={estaSalvandoObservacao}
            onChange={(e) => setRascunho(e.target.value)}
          />
          <div className="observacoes-meta">
            <span>
              Visível para todas as pessoas da família • {rascunho.length}/
              {TAMANHO_MAX_OBSERVACOES}
            </span>
          </div>
          <div className="confirmacao-botoes">
            <button
              type="button"
              className="botao-cancelar"
              disabled={estaSalvandoObservacao}
              onClick={aoCancelarEdicaoObservacao}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="botao-confirmar-duplicado"
              disabled={estaSalvandoObservacao}
            >
              {estaSalvandoObservacao ? "Salvando..." : "Salvar observação"}
            </button>
          </div>
        </form>
      )}

      {isAdmin && estaConfirmando && (
        <div
          className="confirmacao-remocao"
          role="alertdialog"
          aria-label={`Confirmar remoção de ${participante.nome}`}
        >
          <p className="confirmacao-texto">
            Tem certeza que deseja remover <strong>{participante.nome}</strong>{" "}
            da lista?
          </p>
          <div className="confirmacao-botoes">
            <button
              type="button"
              className="botao-cancelar"
              disabled={estaRemovendo}
              onClick={aoCancelarConfirmacao}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="botao-confirmar-remocao"
              disabled={estaRemovendo}
              onClick={() => aoConfirmarRemocao(participante)}
            >
              {estaRemovendo ? "Removendo..." : "Sim, remover"}
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
