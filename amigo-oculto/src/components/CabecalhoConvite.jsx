import { VALOR_MINIMO_PRESENTE } from "../constants/categorias";
import { IconeEtiquetaValor, IconePinheiroEstrela } from "./IconesNatal";

export default function CabecalhoConvite({ isAdmin, aoSair, saindo = false }) {
  return (
    <header className="convite-cabecalho">
      <div className="convite-moldura">
        <IconePinheiroEstrela />
        <p className="convite-selo">Natal da Família Campos</p>
        <h1 className="convite-titulo">Amigo Oculto 2026</h1>
        {isAdmin && (
          <div className="barra-admin-cabecalho">
            <p className="badge-admin">Modo Organização (Admin)</p>
            {aoSair && (
              <button
                type="button"
                className="botao-sair-admin"
                onClick={aoSair}
                disabled={saindo}
              >
                {saindo ? "Saindo..." : "Sair"}
              </button>
            )}
          </div>
        )}
        <p className="convite-subtitulo">
          Deixe seu nome e escolha até 3 ideias do que você gostaria de ganhar
          neste Natal.
        </p>
        <div className="convite-valor-minimo" role="note">
          <IconeEtiquetaValor />
          <span>
            Valor mínimo do presente: <strong>{VALOR_MINIMO_PRESENTE}</strong>
          </span>
        </div>
      </div>
    </header>
  );
}
