import { useState, useEffect } from "react";
import { supabase } from "../supabase";

const opcoes = [
  "Roupas",
  "Livros",
  "Jogos",
  "Eletrônicos",
  "Perfumes",
  "Doces",
];

export default function AmigoOculto({ isAdmin }) {
  const [nome, setNome] = useState("");
  const [cat1, setCat1] = useState("");
  const [cat2, setCat2] = useState("");
  const [cat3, setCat3] = useState("");
  const [participantes, setParticipantes] = useState([]);

  async function buscarParticipantes() {
    const { data } = await supabase.from("participantes").select("*");

    if (data) setParticipantes(data);
  }

  useEffect(() => {
    buscarParticipantes();
  }, []);

  async function salvar(e) {
    e.preventDefault();

    if (!nome || !cat1 || !cat2 || !cat3) {
      alert("Preencha o nome e as 3 categorias!");
      return;
    }
    const { error } = await supabase
      .from("participantes")
      .insert([{ nome, categorias: [cat1, cat2, cat3] }]);

    if (error) {
      alert("Erro ao cadastrar!");
      return;
    }
    setNome("");
    setCat1("");
    setCat2("");
    setCat3("");
    buscarParticipantes();
  }

  async function remover(id) {
    const { error } = await supabase
      .from("participantes")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Não foi possível remover essa pessoa.");
      return;
    }
    buscarParticipantes();
  }

  return (
    <div>
      <h1>Amigo Oculto - 2026 {isAdmin && "(Admin)"}</h1>
      <p>Natal da família Campos</p>
      <form onSubmit={salvar}>
        <input
          type="text"
          placeholder="Nome completo:"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
          }}
        />
        <select value={cat1} onChange={(e) => setCat1(e.target.value)}>
          <option value="">1ª categoria</option>
          {opcoes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={cat2} onChange={(e) => setCat2(e.target.value)}>
          <option value="">2ª categoria</option>
          {opcoes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={cat3} onChange={(e) => setCat3(e.target.value)}>
          <option value="">3ª categoria</option>
          {opcoes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <button type="submit">Cadastrar</button>

        <hr />

        <h2>Participantes {participantes.length}</h2>
        <ul>
          {participantes.map((item) => (
            <li key={item.id}>
              <strong>{item.nome}</strong>: {item.categorias.join(", ")}
              {isAdmin && (
                <button type="button" onClick={() => remover(item.id)}>
                  Remover
                </button>
              )}
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}
