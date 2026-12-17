import { useEffect, useState } from "react";
import {
  LIMITE_ESCOLHAS,
  MINIMO_ESCOLHAS,
  OPCOES_CATEGORIAS,
  TAMANHO_MAX_NOME,
  TAMANHO_MAX_OBSERVACOES,
  TAMANHO_MIN_NOME,
} from "../constants/categorias";
import { supabase } from "../supabase";
import "./AmigoOculto.css";
import AmbienteNatal from "./AmbienteNatal";
import CabecalhoConvite from "./CabecalhoConvite";
import DivisorNatalino from "./DivisorNatalino";
import FormularioCadastro from "./FormularioCadastro";
import ListaParticipantes from "./ListaParticipantes";
import ObservacoesOrganizacao from "./ObservacoesOrganizacao";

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
  const [observacoes, setObservacoes] = useState("");
  const [carregandoObservacoes, setCarregandoObservacoes] = useState(() =>
    Boolean(supabase)
  );
  const [erroObservacoes, setErroObservacoes] = useState("");
  const [salvandoObservacoes, setSalvandoObservacoes] = useState(false);
  const [feedbackObservacoes, setFeedbackObservacoes] = useState(null);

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

  async function buscarObservacoes() {
    if (!supabase) {
      setErroObservacoes(
        "As variáveis de conexão com o banco não estão configuradas neste ambiente."
      );
      setCarregandoObservacoes(false);
      return;
    }

    setCarregandoObservacoes(true);
    setErroObservacoes("");

    const { data, error } = await supabase
      .from("configuracoes")
      .select("observacoes")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      setErroObservacoes(
        "Não conseguimos carregar as observações agora. Confira se a tabela configuracoes já foi criada no Supabase."
      );
      setCarregandoObservacoes(false);
      return;
    }

    setObservacoes(
      typeof data?.observacoes === "string" ? data.observacoes : ""
    );
    setCarregandoObservacoes(false);
  }

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let ativo = true;

    async function carregarInicial() {
      const [respostaParticipantes, respostaConfig] = await Promise.all([
        supabase.from("participantes").select("*"),
        supabase
          .from("configuracoes")
          .select("observacoes")
          .eq("id", 1)
          .maybeSingle(),
      ]);

      if (!ativo) return;

      if (respostaParticipantes.error) {
        setErroLista(
          "Não conseguimos carregar a lista de participantes agora. Tente atualizar a página."
        );
      } else {
        setParticipantes(respostaParticipantes.data || []);
      }
      setCarregandoLista(false);

      if (respostaConfig.error) {
        setErroObservacoes(
          "Não conseguimos carregar as observações agora. Confira se a tabela configuracoes já foi criada no Supabase."
        );
      } else {
        setObservacoes(
          typeof respostaConfig.data?.observacoes === "string"
            ? respostaConfig.data.observacoes
            : ""
        );
      }
      setCarregandoObservacoes(false);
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

  async function salvarObservacoes(textoRecebido) {
    if (salvandoObservacoes) return false;

    if (!supabase) {
      setFeedbackObservacoes({
        tipo: "erro",
        titulo: "Configuração indisponível",
        texto:
          "Não foi possível conectar ao serviço para salvar as observações.",
      });
      return false;
    }

    const textoLimpo = textoRecebido.trim().slice(0, TAMANHO_MAX_OBSERVACOES);

    setSalvandoObservacoes(true);
    setFeedbackObservacoes(null);

    try {
      const { data, error } = await supabase
        .from("configuracoes")
        .upsert(
          {
            id: 1,
            observacoes: textoLimpo,
            atualizado_em: new Date().toISOString(),
          },
          { onConflict: "id" }
        )
        .select("observacoes");

      if (error || !data || data.length === 0) {
        setFeedbackObservacoes({
          tipo: "erro",
          titulo: "Não foi possível salvar",
          texto:
            "Verifique se você continua conectado como administrador e se a tabela configuracoes está configurada no Supabase.",
        });
        return false;
      }

      const observacoesSalvas =
        typeof data[0]?.observacoes === "string"
          ? data[0].observacoes
          : textoLimpo;

      setObservacoes(observacoesSalvas);
      setErroObservacoes("");
      setFeedbackObservacoes({
        tipo: "sucesso",
        titulo: observacoesSalvas ? "Observações salvas!" : "Observações limpas!",
        texto: observacoesSalvas
          ? "As observações já estão visíveis para todas as pessoas da família."
          : "O campo de observações foi limpo para todos os visitantes.",
      });
      return true;
    } catch {
      setFeedbackObservacoes({
        tipo: "erro",
        titulo: "Erro de conexão",
        texto:
          "Aconteceu um problema ao salvar as observações. Tente novamente em instantes.",
      });
      return false;
    } finally {
      setSalvandoObservacoes(false);
    }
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

        <ObservacoesOrganizacao
          observacoes={observacoes}
          carregando={carregandoObservacoes}
          erroCarregamento={erroObservacoes}
          isAdmin={isAdmin}
          salvando={salvandoObservacoes}
          feedback={feedbackObservacoes}
          aoFecharFeedback={() => setFeedbackObservacoes(null)}
          aoSalvar={salvarObservacoes}
          aoRecarregar={buscarObservacoes}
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
