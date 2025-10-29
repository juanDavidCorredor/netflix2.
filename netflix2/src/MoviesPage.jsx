import React from 'react';
import './css/moviesPage.css'; 
import logo from './images/logo_letras.png';
import Footer from './footer.jsx'; 

import Anaconda from './images/Anaconda.png'; 
import manuela from './images/manuelaa.png';
import paola from './images/tia_paola.png';
import gruty from './images/gruty.png'; 
import conchudo from './images/conchudo.jpeg';
import curiosos from './images/curiosos.png';
import kobee from './images/kobee.png'; 
import causa from './images/pe_causa.png'; 

const moviesData = [
  { id: 1, title: 'El Entierro de la Anaconda', image: Anaconda },
  { id: 2, title: 'Manuela', image: manuela },
  { id: 3, title: 'Ant Paola', image: paola },
  { id: 4, title: 'conchudo', image: conchudo },
  { id: 5, title: 'gruty', image: gruty },
  { id: 6, title: 'curiosos', image: curiosos },
  { id: 7, title: 'kobee', image: kobee },
  { id: 8, title: 'pe_causa', image: causa },
  

];

function MoviesPage() {
  return (
    <div className="movies-page-container">
        <img src={logo}/>
      <h1>¡Bienvenido a Netflix2!</h1>
      <p>Gracias por unirte a Netflix2, aquí encontrarás una gran variedad de películas y series.</p>
        {moviesData.map(movie => (
          <div className="movie-card" key={movie.id}>
            <img src={movie.image} alt={movie.title} />
            <div className="overlay">
              <h3>{movie.title}</h3>
            </div>
          </div>
        ))}
    </div>
  );
}
<React.StrictMode><Footer/></React.StrictMode>

export default MoviesPage;