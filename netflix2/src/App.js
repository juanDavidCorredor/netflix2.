import React, { useState } from 'react'; 
import './css/index.css';
import Nabvar from './Nabvar.jsx';
import LeadingPage from './leadingPage.jsx'; 
import LoginForm from './LoginForm.jsx';    
import MoviesPage from './MoviesPage.jsx';   
import Footer from './footer.jsx';           

function App() {
  
  const [showLogin, setShowLogin] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  
  const handleSignInClick = () => {
    setShowLogin(true);
  };

  
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false); 
  };

  
  const handleCancelLogin = () => {
    setShowLogin(false);
  };

  return (
    <React.StrictMode>
      {isLoggedIn ? ( 
        <MoviesPage />
      ) : showLogin ? ( 
        <LoginForm onLoginSuccess={handleLoginSuccess} onCancelLogin={handleCancelLogin} />
      ) : (
        <> 
          <Nabvar onSignInClick={handleSignInClick} />
          <LeadingPage />
          <Footer />
        </>
      )}
    </React.StrictMode>
  );
}
export default App;
