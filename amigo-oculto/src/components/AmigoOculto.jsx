import { useState, useEffect } from "react";
import { supabase } from "../supabase";
export default function AmigoOculto( ){
    const [nome, setNome] = useState('')
    const [cat1, setCat1] = useState('')
    const [cat2, setCat2] = useState('')
    const [cat3, setCat3] = useState('')
    const [participantes, setParticipantes] = useState([])

    async function buscarParticipantes() {
    const { data } = await supabase
    .from('participantes')
    .select('*')

    if (data) setParticipantes(data)
    }

        useEffect(() => {
  buscarParticipantes()
        }, [])

    return (
        <div>

        </div>
    )

}