import { FLOCOS_DECORATIVOS } from "../constants/categorias";

export default function AmbienteNatal() {
  return (
    <div className="ambiente-natal" aria-hidden="true">
      {FLOCOS_DECORATIVOS.map((indice) => (
        <span key={indice} className={`floco floco-${indice + 1}`} />
      ))}
    </div>
  );
}
