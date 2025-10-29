import { useState } from 'react';
import './css/leadingPage.css';
import './css/carrucel.css';
import './css/motivo.css';
import fondo from './images/fondo.png';
import Anaconda from './images/Anaconda.png'; 
import manuela from './images/manuelaa.png';
import paola from './images/tia_paola.png';




const projects = [
  {
    image: Anaconda,

  },
  {
    image: manuela,
  },
  {
    image: paola,
  }
];

function LeadingPage(){
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === projects.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? projects.length - 1 : currentSlide - 1);
  };

    return(
        <div className="leading-todo">
            <div id="home" className="leading-page-container">
                <img src={fondo} alt="el fondo" className='fondo' />
                    <div className="text-container">
                         <h1 className='text_grande '>Disfrura de nuevas series y peliculas,
                            nunca antes vistas
                        </h1>
                        <button className='button'>Explorar</button>
                    </div>
            </div>
            <div id="tendencia" className="tendencia-section">
              <h2 className="text-2">Tendencia</h2>
              <div className="tendencia-titulo">
                <div className="tendencia-info">
                  <p>Descubre de nuestras nuevas peliculas y series en tendencias que estan marcando limites, y son muy unicas</p>
                </div>
                <div className="carousel-container">
                    <button onClick={prevSlide} className="carousel-button prev">&#10094;</button>
                    <div className="carousel-track-container">
                      <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                        {projects.map((project, index) => (
                          <div className="carousel-slide" key={index}>
                            <img src={project.image} alt={`Slide ${index + 1}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={nextSlide} className="carousel-button next">&#10095;</button>
                </div>
              </div>
            </div>
            <div id='motivos' className="motivos-section">
              <h2 className="text-2">Razones para unirte</h2>
              <div className="motivos-grid">
                <div className="motivo-card">
                  <i className="fas fa-tv"></i>
                  <h3>Disfruta en tu TV</h3>
                  <p>Ve en smart TV, PlayStation, Xbox, Chromecast, Apple TV, reproductores de Blu-ray y más.</p>
                </div>
                <div className="motivo-card">
                  <i className="fas fa-download"></i>
                  <h3>Descarga para ver offline</h3>
                  <p>Guarda tu contenido favorito y ten siempre algo para ver.</p>
                </div>
                <div className="motivo-card">
                  <i className="fas fa-mobile-alt"></i>
                  <h3>Ve en todas partes</h3>
                  <p>Disfruta de películas y series ilimitadas en tu teléfono, tablet o computadora.</p>
                </div>
                <div className="motivo-card">
                  <i className="fas fa-ban"></i>
                  <h3>Cancela cuando quieras</h3>
                  <p>Sin contratos molestos ni compromisos. Cancela tu suscripción en línea con dos clics.</p>
                </div>
              </div>
            </div>
        </div>
        
       
    );
}
export default LeadingPage;
