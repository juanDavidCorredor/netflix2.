import React from 'react';
import './css/loginForm.css';

function LoginForm({ onLoginSuccess, onCancelLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div className="login-form-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Correo electrónico o número de teléfono:</label>
          <input type="email" id="email" name="email" placeholder="Email o número de teléfono" required />
        </div>
          <div className="form-group">
          <label htmlFor="password">cuenta bancaria:</label>
          <input type="password" id="cuenta_bancaria" name="cuenta_bancaria" placeholder="Cuenta_bancaria" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input type="password" id="password" name="password" placeholder="Contraseña" required />
        </div>
        <button type="submit" className="login-button">Iniciar Sesión</button>
        <div className="form-help">
          <a href="">¿Necesitas ayuda?</a>
        </div>
        
        <p className="signup-text">¿Primera vez en Netflix? <a href="#">Suscríbete ahora.</a></p>
        {onCancelLogin && (
          <button type="button" className="cancel-button" onClick={onCancelLogin}>
            Volver
          </button>
        )}
      </form>
    </div>
  );
}

export default LoginForm;