
import  {Link} from 'react-router-dom';

import {useEffect, useState} from 'react';
import api from '../../services/api';
import  "./home.css"



function Home() {   
    // eslint-disable-next-line no-unused-vars
    const [ filmes, setFilmes ] = useState ([]);
    const [loading, setLoading] = useState(false)

      useEffect (() =>{  

 async function loadFilmes() {
  const response = await api.get("movie/now_playing", {
    params: {
      api_key: process.env.REACT_APP_TMDB_API_KEY,
      language: "pt-BR",
      page: 1
    }
  });

            console.log(response.data.results.slice(0,10))
            setFilmes(response.data.results);

        

            
        }
        loadFilmes();

      },[])
    

          if(loading){
            return(
                <div className="loading">
                    <h2> Carregando...</h2>

                </div>
            )
          }



       return(
        <div className = "container">
            <div className="lista-filmes">
                {filmes.map((filme) =>{
                    return(
                        <article key={filme.id}>
                            <strong> {filme.title}</strong>
                            <img src={`https://image.tmdb.org/t/p/original/${filme.poster_path}`} alt={filme.title} />
                            <Link to={`/filme/${filme.id}`}>Acessar</Link>
                        </article>

                    )
                })}
            </div>
        </div>
    );
}

export default Home;