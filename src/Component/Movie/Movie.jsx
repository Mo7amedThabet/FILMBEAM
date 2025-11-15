import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

import style from './Movie.module.css'; // fix typo

export default function Movie() {
  const [movies, setMovies] = useState([]);

  async function movieTv() {
    let { data } = await axios.get(
      `https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`
    );
    setMovies(data.results);
  }

  useEffect(() => {
    movieTv();
  }, []);

  return (
    <div className={style.body}>


      <div className={style.bg}>
        <div className={style.carousel} mask>
          {movies.map((x, index) => (
            <article key={index}>
              <img src={'https://image.tmdb.org/t/p/w500/' + x.poster_path} alt={x.original_title} />
              <h2>{x.original_title}</h2>
      
              <div>
                <p>{x.overview}</p>
                <Link className={`${style.Link} btn btn-outline-primary`} to="#">Read more</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      







      <div className="container mt-5">
     
         <div className="row">
     
           {movies.map((x,index)=> <div className="col-12 col-sm-6 col-md-4 mb-4 " key={index}>
       <div className={`card h-100 ${style.card}`}>
         <img 
           src={'https://image.tmdb.org/t/p/w500/'+x.poster_path}
           className="card-img-top img-fluid" 
           alt="Card" 
           style={{ objectFit: "cover", maxHeight: "200px" }}
         />
     
         <div className="card-body d-flex flex-column">
           <h5 className="card-title text-white">{x.original_title}</h5>
           <p className="card-text text-white ">
             {x.overview}
           </p>
     
           <div className={`${style.container} mt-auto`}>
       <div className={`${style.btn}`}> <Link to="#">Read More</Link></div>
     </div>
     
         </div>
       </div>
     
     </div>)}
       
         </div>
       </div>

    </div>
  );
}
