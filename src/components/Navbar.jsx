import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // sticky header
      setSticky(window.scrollY > 100);

      // active nav link tracking
      const sections = document.querySelectorAll('section');
      sections.forEach((sec) => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
          setActiveSection(id);
        }
      });

      // close mobile menu on scroll
      setMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`header${sticky ? ' sticky' : ''}`}>
      <a href="#home" className="logo">
        <div className="logo-img">
          <span style={{ fontFamily: "'Poppins', sans-serif" }}>Sajini Weerasinghe</span>
        </div>
      </a>

      <i
        className={`bx ${menuOpen ? 'bx-x' : 'bx-menu'}`}
        id="menu-icon"
        onClick={() => setMenuOpen((prev) => !prev)}
      />

      <nav className={`navbar${menuOpen ? ' active' : ''}`}>
        <a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={handleNavClick}>Home</a>
        <a href="#services" className={activeSection === 'services' ? 'active' : ''} onClick={handleNavClick}>Services</a>
        <a href="#resume" className={activeSection === 'resume' ? 'active' : ''} onClick={handleNavClick}>Resume</a>
        <a href="#portfolio" className={activeSection === 'portfolio' ? 'active' : ''} onClick={handleNavClick}>Projects</a>
        <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={handleNavClick}>Contact</a>
      </nav>
    </header>
  );
};

export default Navbar;
