import { LIMITE_ESCOLHAS, OPCOES_CATEGORIAS } from "../constants/categorias";
import { IconeCheck } from "./IconesNatal";

export default function SeletorCategorias({
  selecionadas,
  aoAlternarCategoria,
}) {
  const limiteAtingido = selecionadas.length >= LIMITE_ESCOLHAS;
  const faltam = LIMITE_ESCOLHAS - selecionadas.length;

  return (
    <>
      <div className="passo-bloco">
        <div className="passo-cabecalho">
          <span className="passo-titulo">
            <span className="passo-numero">2.</span> Escolha {LIMITE_ESCOLHAS}{" "}
            opções que você gostaria de ganhar
          </span>
          <p className="passo-ajuda">
            Toque nas opções abaixo para marcar ou desmarcar.
          </p>
        </div>

        <div
          className={`barra-contador ${
            limiteAtingido ? "barra-contador--completa" : ""
          }`}
          aria-live="polite"
        >
          <div className="contador-texto-grupo">
            <strong className="contador-texto">
              Selecionadas: {selecionadas.length} de {LIMITE_ESCOLHAS}
            </strong>
            <span className="contador-dica">
              {limiteAtingido
                ? "Pronto! Você já escolheu 3. Para trocar, toque em uma marcada."
                : `Falta escolher ${faltam} ${
                    faltam === 1 ? "opção" : "opções"
                  }.`}
            </span>
          </div>
          <div className="contador-pontos" aria-hidden="true">
            {[0, 1, 2].map((posicao) => (
              <span
                key={posicao}
                className={`contador-ponto ${
                  posicao < selecionadas.length ? "contador-ponto--ativo" : ""
                }`}
              />
            ))}
          </div>
        </div>

        <div
          className="grade-categorias"
          role="group"
          aria-label="Opções de categorias de presente"
        >
          {OPCOES_CATEGORIAS.map((opcao) => {
            const estaMarcada = selecionadas.includes(opcao);
            const estaBloqueada = !estaMarcada && limiteAtingido;

            return (
              <label
                key={opcao}
                className={`categoria-card ${
                  estaMarcada ? "categoria-card--selecionada" : ""
                } ${estaBloqueada ? "categoria-card--bloqueada" : ""}`}
              >
                <input
                  type="checkbox"
                  className="categoria-input"
                  checked={estaMarcada}
                  disabled={estaBloqueada}
                  onChange={() => aoAlternarCategoria(opcao)}
                />
                <span className="categoria-caixa" aria-hidden="true">
                  {estaMarcada && <IconeCheck />}
                </span>
                <span className="categoria-nome">{opcao}</span>
                {estaMarcada && (
                  <span className="categoria-status">Escolhida</span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      {selecionadas.length > 0 && (
        <div className="resumo-escolhas" aria-label="Resumo das escolhas">
          <p className="resumo-titulo">Suas escolhas:</p>
          <div className="resumo-chips">
            {selecionadas.map((item) => (
              <button
                key={item}
                type="button"
                className="chip-escolha"
                onClick={() => aoAlternarCategoria(item)}
                aria-label={`Desmarcar ${item}`}
              >
                <span>{item}</span>
                <span className="chip-remover" aria-hidden="true">
                  ×
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
