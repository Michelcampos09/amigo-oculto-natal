export default function AvisoFeedback({
  tipo,
  titulo,
  texto,
  rotuloBotao = "Fechar aviso",
  aoFechar,
}) {
  return (
    <div
      className={`aviso-feedback aviso-feedback--${tipo}`}
      role={tipo === "erro" ? "alert" : "status"}
      aria-live="polite"
    >
      <div className="aviso-conteudo">
        {titulo && <strong className="aviso-titulo">{titulo}</strong>}
        <p className="aviso-texto">{texto}</p>
      </div>
      {aoFechar && (
        <button type="button" className="aviso-fechar" onClick={aoFechar}>
          {rotuloBotao}
        </button>
      )}
    </div>
  );
}
