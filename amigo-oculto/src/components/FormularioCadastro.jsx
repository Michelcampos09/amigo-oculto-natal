import { useState } from "react";
import {
  LIMITE_ESCOLHAS,
  MINIMO_ESCOLHAS,
  OPCOES_CATEGORIAS,
  TAMANHO_MAX_NOME,
  TAMANHO_MIN_NOME,
} from "../constants/categorias";
import AvisoFeedback from "./AvisoFeedback";
import SeletorCategorias from "./SeletorCategorias";

function normalizarNome(valor) {
  return valor.trim().replace(/\s+/g, " ");
}

export default function FormularioCadastro({
  participantes = [],
  aoCadastrar,
  enviando,
  feedback,
  aoLimparFeedback,
}) {
  const [nome, setNome] = useState("");
  const [selecionadas, setSelecionadas] = useState([]);
  const [erroValidacao, setErroValidacao] = useState(null);
  const [confirmandoDuplicado, setConfirmandoDuplicado] = useState(false);

  function limparErrosVisiveis() {
    if (erroValidacao) {
      setErroValidacao(null);
    }
    if (feedback?.tipo === "erro") {
      aoLimparFeedback();
    }
  }

  function alternarCategoria(opcao) {
    limparErrosVisiveis();

    setSelecionadas((anteriores) => {
      if (anteriores.includes(opcao)) {
        return anteriores.filter((item) => item !== opcao);
      }
      if (anteriores.length >= LIMITE_ESCOLHAS) {
        return anteriores;
      }
      return [...anteriores, opcao];
    });
  }

  async function enviarCadastro(nomeLimpo, categoriasValidas) {
    setErroValidacao(null);
    setConfirmandoDuplicado(false);

    const sucesso = await aoCadastrar(nomeLimpo, categoriasValidas);

    if (sucesso) {
      setNome("");
      setSelecionadas([]);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (enviando) return;

    const nomeLimpo = normalizarNome(nome);
    const categoriasValidas = Array.from(new Set(selecionadas)).filter((item) =>
      OPCOES_CATEGORIAS.includes(item)
    );
    const categoriasForaDoPadrao =
      categoriasValidas.length !== selecionadas.length ||
      categoriasValidas.length < MINIMO_ESCOLHAS ||
      categoriasValidas.length > LIMITE_ESCOLHAS;

    if (!nomeLimpo && categoriasValidas.length < MINIMO_ESCOLHAS) {
      aoLimparFeedback();
      setConfirmandoDuplicado(false);
      setErroValidacao({
        tipo: "erro",
        titulo: "Falta preencher seus dados",
        texto: `Escreva o seu nome e escolha pelo menos ${MINIMO_ESCOLHAS} opção (até ${LIMITE_ESCOLHAS}) nas categorias.`,
      });
      return;
    }

    if (!nomeLimpo) {
      aoLimparFeedback();
      setConfirmandoDuplicado(false);
      setErroValidacao({
        tipo: "erro",
        titulo: "Faltou o seu nome",
        texto:
          "Por favor, digite o seu nome para sabermos quem escolheu os presentes.",
      });
      return;
    }

    if (nomeLimpo.length < TAMANHO_MIN_NOME) {
      aoLimparFeedback();
      setConfirmandoDuplicado(false);
      setErroValidacao({
        tipo: "erro",
        titulo: "Nome muito curto",
        texto: `Digite pelo menos ${TAMANHO_MIN_NOME} letras no seu nome.`,
      });
      return;
    }

    if (nomeLimpo.length > TAMANHO_MAX_NOME) {
      aoLimparFeedback();
      setConfirmandoDuplicado(false);
      setErroValidacao({
        tipo: "erro",
        titulo: "Nome muito grande",
        texto: `Use no máximo ${TAMANHO_MAX_NOME} caracteres no seu nome.`,
      });
      return;
    }

    if (categoriasForaDoPadrao) {
      aoLimparFeedback();
      setConfirmandoDuplicado(false);
      setErroValidacao({
        tipo: "erro",
        titulo: `Escolha pelo menos ${MINIMO_ESCOLHAS} opção`,
        texto: `Marque de ${MINIMO_ESCOLHAS} a ${LIMITE_ESCOLHAS} opções válidas nas categorias antes de confirmar.`,
      });
      return;
    }

    const nomeNormalizado = nomeLimpo.toLowerCase();
    const jaExisteNome = participantes.some(
      (item) => normalizarNome(item.nome || "").toLowerCase() === nomeNormalizado
    );

    if (jaExisteNome && !confirmandoDuplicado) {
      aoLimparFeedback();
      setErroValidacao(null);
      setConfirmandoDuplicado(true);
      return;
    }

    await enviarCadastro(nomeLimpo, categoriasValidas);
  }

  const avisoVisivel = erroValidacao || feedback;
  const nomeExibicaoDuplicado = normalizarNome(nome);

  return (
    <section className="cartao-secao" aria-labelledby="titulo-cadastro">
      <h2 id="titulo-cadastro" className="sr-only">
        Formulário de participação no Amigo Oculto
      </h2>

      <form onSubmit={handleSubmit} noValidate className="formulario-cadastro">
        <div className="passo-bloco">
          <label htmlFor="campo-nome" className="passo-titulo">
            <span className="passo-numero">1.</span> Qual é o seu nome?
          </label>
          <p className="passo-ajuda">
            Escreva seu nome e sobrenome (ou como a família te chama).
          </p>
          <input
            id="campo-nome"
            type="text"
            autoComplete="name"
            maxLength={TAMANHO_MAX_NOME}
            className="campo-texto"
            placeholder="Ex.: Tia Maria ou João Campos"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              setConfirmandoDuplicado(false);
              limparErrosVisiveis();
            }}
          />
        </div>

        <SeletorCategorias
          selecionadas={selecionadas}
          aoAlternarCategoria={alternarCategoria}
        />

        {confirmandoDuplicado && (
          <div
            className="confirmacao-duplicado"
            role="alertdialog"
            aria-label="Nome já cadastrado na lista"
          >
            <strong className="confirmacao-duplicado-titulo">
              Esse nome já aparece na lista
            </strong>
            <p className="confirmacao-duplicado-texto">
              Já existe alguém com o nome{" "}
              <strong>{nomeExibicaoDuplicado}</strong> na lista. É outra pessoa
              ou você deseja cadastrar mesmo assim?
            </p>
            <div className="confirmacao-botoes">
              <button
                type="button"
                className="botao-cancelar"
                disabled={enviando}
                onClick={() => setConfirmandoDuplicado(false)}
              >
                Alterar o nome
              </button>
              <button
                type="button"
                className="botao-confirmar-duplicado"
                disabled={enviando}
                onClick={() =>
                  enviarCadastro(
                    nomeExibicaoDuplicado,
                    Array.from(new Set(selecionadas)).filter((item) =>
                      OPCOES_CATEGORIAS.includes(item)
                    )
                  )
                }
              >
                {enviando
                  ? "Salvando suas escolhas..."
                  : "Sim, cadastrar mesmo assim"}
              </button>
            </div>
          </div>
        )}

        {avisoVisivel && (
          <AvisoFeedback
            tipo={avisoVisivel.tipo}
            titulo={avisoVisivel.titulo}
            texto={avisoVisivel.texto}
            aoFechar={() => {
              setErroValidacao(null);
              aoLimparFeedback();
            }}
          />
        )}

        <button type="submit" className="botao-principal" disabled={enviando}>
          {enviando ? "Enviando cadastro..." : "Confirmar meu cadastro"}
        </button>
      </form>
    </section>
  );
}
