export default function CartaoParticipante({
  participante,
  isAdmin,
  estaConfirmando,
  estaRemovendo,
  aoPedirConfirmacao,
  aoCancelarConfirmacao,
  aoConfirmarRemocao,
}) {
  const categoriasItem = Array.isArray(participante.categorias)
    ? participante.categorias
    : [];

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
