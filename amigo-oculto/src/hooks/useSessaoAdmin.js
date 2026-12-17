import { useState } from "react";

const CHAVE_SESSAO_ADMIN = "amigo_oculto_admin_autenticado";
let sessaoMemoria = false;

export function verificarCredenciaisAdmin(usuario, senha) {
  return (
    usuario.trim().toLowerCase() === "admin" &&
    senha.trim().toLowerCase() === "admin"
  );
}

export function lerSessaoAdmin() {
  try {
    if (window.sessionStorage.getItem(CHAVE_SESSAO_ADMIN) === "true") {
      return true;
    }
  } catch {
    // Fallback para sessao em memoria se sessionStorage estiver indisponivel
  }
  return sessaoMemoria;
}

export function salvarSessaoAdmin() {
  sessaoMemoria = true;
  try {
    window.sessionStorage.setItem(CHAVE_SESSAO_ADMIN, "true");
  } catch {
    // Ignora falha de armazenamento se sessionStorage estiver bloqueado
  }
}

export function limparSessaoAdmin() {
  sessaoMemoria = false;
  try {
    window.sessionStorage.removeItem(CHAVE_SESSAO_ADMIN);
  } catch {
    // Ignora falha de armazenamento se sessionStorage estiver bloqueado
  }
}

export function useSessaoAdmin() {
  const [sessao] = useState(() => lerSessaoAdmin());

  return { sessao, verificandoSessao: false };
}
