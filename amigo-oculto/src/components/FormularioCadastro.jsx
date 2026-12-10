import { useState } from "react";
import { LIMITE_ESCOLHAS } from "../constants/categorias";
import AvisoFeedback from "./AvisoFeedback";
import SeletorCategorias from "./SeletorCategorias";

export default function FormularioCadastro({
  aoCadastrar,
  salvando,
  feedback,
  aoLimparFeedback,
}) {
  const [nome, setNome] = useState("");
  const [selecionadas, setSelecionadas] = useState([]);
  const [erroValidacao, setErroValidacao] = useState(null);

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

  async function handleSubmit(e) {
    e.preventDefault();

    const nomeLimpo = nome.trim();

    if (!nomeLimpo && selecionadas.length !== LIMITE_ESCOLHAS) {
      aoLimparFeedback();
      setErroValidacao({
        tipo: "erro",
        titulo: "Falta preencher seus dados",
        texto:
          "Escreva o seu nome no passo 1 e escolha exatamente 3 opções de presente no passo 2.",
      });
      return;
    }

    if (!nomeLimpo) {
      aoLimparFeedback();
      setErroValidacao({
        tipo: "erro",
        titulo: "Faltou o seu nome",
        texto:
          "Por favor, digite o seu nome no passo 1 para sabermos quem escolheu os presentes.",
      });
      return;
    }

    if (selecionadas.length < LIMITE_ESCOLHAS) {
      const faltam = LIMITE_ESCOLHAS - selecionadas.length;
      const textoQuantidade =
        selecionadas.length === 0
          ? "Você ainda não escolheu nenhuma opção. Marque 3 categorias no passo 2."
          : `Você escolheu ${selecionadas.length} ${
              selecionadas.length === 1 ? "opção" : "opções"
            }. Falta escolher só mais ${faltam}!`;

      aoLimparFeedback();
      setErroValidacao({
        tipo: "erro",
        titulo: "Escolha 3 opções de presente",
        texto: textoQuantidade,
      });
      return;
    }

    setErroValidacao(null);
    const sucesso = await aoCadastrar(nomeLimpo, selecionadas);

    if (sucesso) {
      setNome("");
      setSelecionadas([]);
    }
  }

  const avisoVisivel = erroValidacao || feedback;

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
            className="campo-texto"
            placeholder="Ex.: Tia Maria ou João Campos"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              limparErrosVisiveis();
            }}
          />
        </div>

        <SeletorCategorias
          selecionadas={selecionadas}
          aoAlternarCategoria={alternarCategoria}
        />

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

        <button type="submit" className="botao-principal" disabled={salvando}>
          {salvando ? "Salvando suas escolhas..." : "Confirmar meu cadastro"}
        </button>
      </form>
    </section>
  );
}
