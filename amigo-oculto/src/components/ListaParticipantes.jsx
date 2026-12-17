import { useState } from "react";
import AvisoFeedback from "./AvisoFeedback";
import CartaoParticipante from "./CartaoParticipante";
import { IconePresente } from "./IconesNatal";

export default function ListaParticipantes({
  participantes,
  carregando,
  erro,
  isAdmin,
  feedbackAdmin,
  aoFecharFeedbackAdmin,
  aoRecarregar,
  aoRemoverParticipante,
  aoSalvarObservacao,
}) {
  const [confirmandoRemocaoId, setConfirmandoRemocaoId] = useState(null);
  const [removendoId, setRemovendoId] = useState(null);
  const [editandoObservacaoId, setEditandoObservacaoId] = useState(null);
  const [salvandoObservacaoId, setSalvandoObservacaoId] = useState(null);

  async function handleConfirmarRemocao(participante) {
    setRemovendoId(participante.id);
    await aoRemoverParticipante(participante);
    setRemovendoId(null);
    setConfirmandoRemocaoId(null);
  }

  async function handleSalvarObservacao(participante, texto) {
    setSalvandoObservacaoId(participante.id);
    const sucesso = await aoSalvarObservacao(participante, texto);
    setSalvandoObservacaoId(null);
    if (sucesso) {
      setEditandoObservacaoId(null);
    }
    return sucesso;
  }

  return (
    <section
      className="cartao-secao secao-participantes"
      aria-labelledby="titulo-participantes"
    >
      <div className="participantes-cabecalho">
        <div className="participantes-titulo-grupo">
          <IconePresente />
          <div>
            <h2 id="titulo-participantes" className="secao-titulo">
              Quem já está participando
            </h2>
            <p className="secao-subtitulo">
              {participantes.length === 0
                ? "Nenhuma pessoa cadastrada ainda."
                : `${participantes.length} ${
                    participantes.length === 1
                      ? "pessoa cadastrada"
                      : "pessoas cadastradas"
                  } até agora`}
            </p>
          </div>
        </div>
      </div>

      {isAdmin && feedbackAdmin && (
        <AvisoFeedback
          tipo={feedbackAdmin.tipo}
          texto={feedbackAdmin.texto}
          rotuloBotao="Fechar"
          aoFechar={aoFecharFeedbackAdmin}
        />
      )}

      {carregando ? (
        <p className="estado-lista">Carregando participantes...</p>
      ) : erro ? (
        <AvisoFeedback
          tipo="erro"
          texto={erro}
          rotuloBotao="Tentar de novo"
          aoFechar={aoRecarregar}
        />
      ) : participantes.length === 0 ? (
        <p className="estado-lista">
          Seja a primeira pessoa da família a deixar suas sugestões acima!
        </p>
      ) : (
        <ul className="lista-participantes">
          {participantes.map((item) => (
            <CartaoParticipante
              key={item.id}
              participante={item}
              isAdmin={isAdmin}
              estaConfirmando={confirmandoRemocaoId === item.id}
              estaRemovendo={removendoId === item.id}
              aoPedirConfirmacao={(id) => {
                setEditandoObservacaoId(null);
                setConfirmandoRemocaoId(id);
                aoFecharFeedbackAdmin();
              }}
              aoCancelarConfirmacao={() => setConfirmandoRemocaoId(null)}
              aoConfirmarRemocao={handleConfirmarRemocao}
              estaEditandoObservacao={editandoObservacaoId === item.id}
              estaSalvandoObservacao={salvandoObservacaoId === item.id}
              aoAbrirEdicaoObservacao={(id) => {
                setConfirmandoRemocaoId(null);
                setEditandoObservacaoId(id);
                aoFecharFeedbackAdmin();
              }}
              aoCancelarEdicaoObservacao={() => setEditandoObservacaoId(null)}
              aoSalvarObservacao={handleSalvarObservacao}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
