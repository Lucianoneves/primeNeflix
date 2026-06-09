

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./favoritos.css";
import {toast} from "react-toastify"

function Favoritos() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    const minhaLista = localStorage.getItem("@primeflix");
    setFilmes(JSON.parse(minhaLista) || []);
  }, []);

  function excluirFilme(id) {
    const filtroFilmes = filmes.filter((item) => item.id !== id);

    setFilmes(filtroFilmes);
    localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes));
     toast.success("Filme excluido com sucesso!");
  }

  return (
    <div className="meus-filmes">
      <h1>Meus filmes</h1>

      <ul>
        {filmes.map((item) => (
          <li key={item.id}>
            <span>{item.title}</span>
            <Link to={`/filme/${item.id}`}>Ver detalhes do filme</Link>
            <button onClick={() => excluirFilme(item.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Favoritos;
