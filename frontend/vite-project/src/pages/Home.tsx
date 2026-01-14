
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';



const Home: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="smart-decide-app">
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
       
    
        </div>
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/signup" className="mobile-signup" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-cta">
        <Link to="/signup" className="signup-btn">           
</Link>
            <Link to="/login" className="login-btn">Sign In</Link>
            </div>
        
          </div>
  
        </div>
      </div>
    </div>
  );
};

export default Home;