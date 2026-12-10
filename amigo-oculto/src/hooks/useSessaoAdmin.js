import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export function useSessaoAdmin() {
  const [sessao, setSessao] = useState(null);
  const [verificandoSessao, setVerificandoSessao] = useState(() =>
    Boolean(supabase)
  );

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let ativo = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!ativo) return;
        setSessao(data?.session ?? null);
        setVerificandoSessao(false);
      })
      .catch(() => {
        if (!ativo) return;
        setSessao(null);
        setVerificandoSessao(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      if (!ativo) return;
      setSessao(novaSessao ?? null);
      setVerificandoSessao(false);
    });

    return () => {
      ativo = false;
      subscription.unsubscribe();
    };
  }, []);

  return { sessao, verificandoSessao };
}
