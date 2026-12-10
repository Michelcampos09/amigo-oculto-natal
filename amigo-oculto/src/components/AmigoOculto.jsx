import { useEffect, useState } from "react";
import {
  LIMITE_ESCOLHAS,
  MINIMO_ESCOLHAS,
  OPCOES_CATEGORIAS,
  TAMANHO_MAX_NOME,
  TAMANHO_MIN_NOME,
} from "../constants/categorias";
import { supabase } from "../supabase";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import CabecalhoConvite from "./CabecalhoConvite";
import DivisorNatalino from "./DivisorNatalino";
import FormularioCadastro from "./FormularioCadastro";
import ListaParticipantes from "./ListaParticipantes";

export default function AmigoOculto({ isAdmin = false, aoSair, saindo = false }) {
  const [participantes, setParticipantes] = useState([]);
  const [carregandoLista, setCarregandoLista] = useState(() => Boolean(supabase));
  const [erroLista, setErroLista] = useState(() =>
    supabase
      ? ""
      : "As variáveis de conexão com o banco não estão configuradas neste ambiente."
  );
  const [enviando, setEnviando] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState(null);
  const [feedbackAdmin, setFeedbackAdmin] = useState(null);

  async function buscarParticipantes() {
    if (!supabase) {
      setErroLista(
        "As variáveis de conexão com o banco não estão configuradas neste ambiente."
      );
      setCarregandoLista(false);
      return;
    }

    setCarregandoLista(true);
    setErroLista("");

    const { data, error } = await supabase.from("participantes").select("*");

    if (error) {
      setErroLista(
        "Não conseguimos carregar a lista de participantes agora. Tente atualizar a página."
      );
      setCarregandoLista(false);
      return;
    }

    setParticipantes(data || []);
    setCarregandoLista(false);
  }

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let ativo = true;

    async function carregarInicial() {
      const { data, error } = await supabase.from("participantes").select("*");
      if (!ativo) return;

      if (error) {
        setErroLista(
          "Não conseguimos carregar a lista de participantes agora. Tente atualizar a página."
        );
        setCarregandoLista(false);
        return;
      }

      setParticipantes(data || []);
      setCarregandoLista(false);
    }

    carregarInicial();

    return () => {
      ativo = false;
    };
  }, []);

  async function cadastrarParticipante(nomeRecebido, categoriasRecebidas) {
    if (enviando) return false;

    if (!supabase) {
      setFeedbackForm({
        tipo: "erro",
        titulo: "Configuração indisponível",
        texto:
          "Não foi possível conectar ao serviço agora. Tente novamente mais tarde.",
      });
      return false;
    }

    const nomeLimpo = nomeRecebido.trim().replace(/\s+/g, " ");
    const categorias = Array.from(new Set(categoriasRecebidas)).filter((item) =>
      OPCOES_CATEGORIAS.includes(item)
    );

    if (
      nomeLimpo.length < TAMANHO_MIN_NOME ||
      nomeLimpo.length > TAMANHO_MAX_NOME ||
      categorias.length < MINIMO_ESCOLHAS ||
      categorias.length > LIMITE_ESCOLHAS
    ) {
      setFeedbackForm({
        tipo: "erro",
        titulo: "Verifique os dados informados",
        texto:
          "Confira seu nome e selecione de 1 a 3 opções válidas antes de enviar.",
      });
      return false;
    }

    setEnviando(true);
    setFeedbackForm(null);

    const { error } = await supabase
      .from("participantes")
      .insert([{ nome: nomeLimpo, categorias }]);

    setEnviando(false);

    if (error) {
      setFeedbackForm({
        tipo: "erro",
        titulo: "Não foi possível salvar agora",
        texto:
          "Aconteceu um problema ao enviar suas escolhas. Aguarde um instante e tente novamente.",
      });
      return false;
    }

    const textoOpcoes =
      categorias.length === 1
        ? "Sua opção escolhida já está na lista do Amigo Oculto da família."
        : `Suas ${categorias.length} opções já estão na lista do Amigo Oculto da família.`;

    setFeedbackForm({
      tipo: "sucesso",
      titulo: "Cadastro realizado com sucesso!",
      texto: `Que ótimo, ${nomeLimpo}! ${textoOpcoes}`,
    });
    buscarParticipantes();
    return true;
  }

  async function removerParticipante(participante) {
    if (!supabase) {
      setFeedbackAdmin({
        tipo: "erro",
        texto: "Não foi possível conectar ao serviço para remover.",
      });
      return;
    }

    setFeedbackAdmin(null);

    const { data, error } = await supabase
      .from("participantes")
      .delete()
      .eq("id", participante.id)
      .select("id");

    if (error || !data || data.length === 0) {
      setFeedbackAdmin({
        tipo: "erro",
        texto: `Não foi possível remover ${participante.nome}. Verifique se você continua conectado e tente novamente.`,
      });
      return;
    }

    setFeedbackAdmin({
      tipo: "sucesso",
      texto: `${participante.nome} foi removido(a) da lista.`,
    });
    buscarParticipantes();
  }

  return (
    <div className="pagina-natal">
      <AmbienteNatal />

      <main className="conteudo-principal">
        <CabecalhoConvite
          isAdmin={isAdmin}
          aoSair={aoSair}
          saindo={saindo}
        />

        <FormularioCadastro
          participantes={participantes}
          aoCadastrar={cadastrarParticipante}
          enviando={enviando}
          feedback={feedbackForm}
          aoLimparFeedback={() => setFeedbackForm(null)}
        />

        <DivisorNatalino />

        <ListaParticipantes
          participantes={participantes}
          carregando={carregandoLista}
          erro={erroLista}
          isAdmin={isAdmin}
          feedbackAdmin={feedbackAdmin}
          aoFecharFeedbackAdmin={() => setFeedbackAdmin(null)}
          aoRecarregar={buscarParticipantes}
          aoRemoverParticipante={removerParticipante}
        />

        <footer className="rodape-natal">
          <p>Com carinho, Natal da Família Campos • 2026</p>
        </footer>
      </main>
    </div>
  );
}
