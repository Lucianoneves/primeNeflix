

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import './filme.css';
import api from "../../services/api"
import {toast} from "react-toastify"

function Filme() {
  const { id } = useParams();
  const [filme, setFilme] = useState({})
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  function salvarFilme() {
    try {
      let filmesSalvos = JSON.parse(localStorage.getItem("@primeflix")) || [];  
      
      const filmeExiste = filmesSalvos.some(f => f.id === filme.id);
      if (filmeExiste) {
        toast.warning("Este filme já está salvo!");
        return;
      }

      filmesSalvos.push(filme);
      localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));    


       toast.success("Filme salvo com sucesso!");
    } catch (err) {      
      toast.error("Erro ao salvar filme!");
    }
  }
  



  useEffect(() => {
    async function loadFilme() {
      try {
        const response = await api.get(`/movie/${id}`, {
          params: {
            api_key: process.env.REACT_APP_TMDB_API_KEY,
            language: "pt-BR",
          }
        });
        setFilme(response.data);
        setLoading(false);

      } catch (err) {
       
        navigate("/", { replace: true })
        return
      }
    }
    loadFilme();

    return () => {
      
    }

  }, [id, navigate])

  if (loading) return <div><h2>Carregando...</h2></div>;




  return (
    <div className="filme-container">
      <h1>{filme.title}</h1>
      {filme.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w500${filme.poster_path}`}
          alt={filme.title}
        />
      )}

      <p><strong>Descrição:</strong> {filme.overview}</p>
      {filme.release_date && <p><strong>Lançamento:</strong> {filme.release_date}</p>}
      {filme.vote_average && <p><strong>Nota:</strong> {filme.vote_average}/10</p>}

      <div className="area-buttons">
        <button onClick={salvarFilme}>salvar</button>
        <button>
          <a target="_blank" href={`https://youtube.com/results?search_query=${filme.title}Trailer`} rel="noreferrer">
            Trailler
          </a>
        </button>
      </div>
    </div>

  );
}

export default Filme;