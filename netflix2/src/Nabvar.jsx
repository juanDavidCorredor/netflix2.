import './css/nabvar.css';
import logo from './images/logo_letras.png'; // Asegúrate de que la ruta a tu logo sea correcta

function Nabvar({ onSignInClick }) {
  return (
    <header className='Nabvar'>
      <div className="nav-left-section">
        <nav>
          <ul className='nav-ul'>
            <li><a href="#home"><img src={logo} alt="Logo Netflix2" className='logo' /></a></li>
            <li><a href="#tendencia">Tendencia</a></li>
            <li><a href="#motivos">Motivos</a></li>
          </ul>
        </nav>
      </div>
      
      <button className="button-login" onClick={onSignInClick}>Iniciar Sesión</button>
    </header>
  );
}

export default Nabvar;
