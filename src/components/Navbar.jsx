import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Detectar cambios en el tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Si cambiamos a pantalla grande, cerramos el menú móvil
      if (!mobile) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          Mi hamburger
        </div>
        
        {/* Menú para pantallas grandes - enlaces visibles */}
        <div className={`nav-menu ${isMobile ? 'hidden' : 'visible'}`}>
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#servicios" className="nav-link">Servicios</a>
          <a href="#productos" className="nav-link">Productos</a>
          <a href="#contacto" className="nav-link">Contacto</a>
        </div>
        
        {/* Hamburguesa solo para móviles */}
        {isMobile && (
          <div 
            className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
            onClick={toggleMenu}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </div>
        )}
      </div>
      
      {/* Menú desplegable para móviles */}
      {isMobile && (
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <a href="#inicio" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Inicio</a>
          <a href="#servicios" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Servicios</a>
          <a href="#productos" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Productos</a>
          <a href="#contacto" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Contacto</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;