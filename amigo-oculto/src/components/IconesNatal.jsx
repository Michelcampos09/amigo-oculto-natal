export function IconePinheiroEstrela() {
  return (
    <svg
      className="icone-svg icone-cabecalho"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="svg-traco-dourado-claro"
        d="M24 5.5L25.4 8.6L28.8 9L26.2 11.3L26.9 14.7L24 12.9L21.1 14.7L21.8 11.3L19.2 9L22.6 8.6L24 5.5Z"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        className="svg-traco-creme"
        d="M24 16.5L15.5 26.5H20.5L13 35.5H35L27.5 26.5H32.5L24 16.5Z"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        className="svg-traco-dourado-claro"
        d="M24 35.5V41.5M20 41.5H28"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconeDivisorEstrela() {
  return (
    <svg
      className="icone-svg icone-divisor"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3L13.9 9.1L20 11L13.9 12.9L12 19L10.1 12.9L4 11L10.1 9.1L12 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconePresente() {
  return (
    <svg
      className="icone-svg icone-secao"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4.5"
        y="10.5"
        width="19"
        height="4.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.5 15V22.5C6.5 23.3 7.2 24 8 24H20C20.8 24 21.5 23.3 21.5 22.5V15"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        className="svg-traco-dourado"
        d="M14 10.5V24"
        strokeWidth="1.6"
      />
      <path
        className="svg-traco-dourado"
        d="M14 10.5C11.8 10.5 9 9.5 9 7.3C9 5.8 10.2 4.8 11.6 4.8C13.2 4.8 14 7.1 14 10.5ZM14 10.5C16.2 10.5 19 9.5 19 7.3C19 5.8 17.8 4.8 16.4 4.8C14.8 4.8 14 7.1 14 10.5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeCheck() {
  return (
    <svg
      className="icone-check"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5L8.2 14.2L15.8 6.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeRecado({ pequena = false }) {
  return (
    <svg
      className={
        pequena ? "icone-svg icone-recado-pequeno" : "icone-svg icone-secao"
      }
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6.5 5.5H17.5L21.5 9.5V22C21.5 22.8 20.8 23.5 20 23.5H6.5C5.7 23.5 5 22.8 5 22V7C5 6.2 5.7 5.5 6.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M17 5.5V10H21.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        className="svg-traco-dourado"
        d="M9 13.5H17.5M9 17.5H15.5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconeEtiquetaValor() {
  return (
    <svg
      className="icone-svg icone-valor"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="svg-traco-dourado-claro"
        d="M10.5 3.5H15.5C16.1 3.5 16.5 3.9 16.5 4.5V9.5L9.8 16.2C9.2 16.8 8.2 16.8 7.6 16.2L3.8 12.4C3.2 11.8 3.2 10.8 3.8 10.2L10.5 3.5Z"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle
        className="svg-traco-dourado-claro"
        cx="13.5"
        cy="6.5"
        r="1"
        strokeWidth="1.3"
      />
    </svg>
  );
}
