import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import CabecalhoConvite from "./CabecalhoConvite";
import DivisorNatalino from "./DivisorNatalino";
import FormularioCadastro from "./FormularioCadastro";
import ListaParticipantes from "./ListaParticipantes";

export default function AmigoOculto({ isAdmin = false }) {
  const [participantes, setParticipantes] = useState([]);
  const [carregandoLista, setCarregandoLista] = useState(true);
  const [erroLista, setErroLista] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState(null);
  const [feedbackAdmin, setFeedbackAdmin] = useState(null);

  async function buscarParticipantes() {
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

  async function cadastrarParticipante(nomeLimpo, categorias) {
    setSalvando(true);
    setFeedbackForm(null);

    const { error } = await supabase
      .from("participantes")
      .insert([{ nome: nomeLimpo, categorias }]);

    setSalvando(false);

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
    setFeedbackAdmin(null);

    const { error } = await supabase
      .from("participantes")
      .delete()
      .eq("id", participante.id);

    if (error) {
      setFeedbackAdmin({
        tipo: "erro",
        texto: `Não foi possível remover ${participante.nome}. Tente novamente.`,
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
        <CabecalhoConvite isAdmin={isAdmin} />

        <FormularioCadastro
          aoCadastrar={cadastrarParticipante}
          salvando={salvando}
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
