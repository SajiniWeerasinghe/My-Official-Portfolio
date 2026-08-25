import { useEffect, useRef } from 'react';
import heroImg from '../assets/hero.jpg';
import cvFile from '/Sajini-Weerasinghe-CV.pdf';

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    let script;
    const initTyped = () => {
      if (window.Typed && !typedRef.current) {
        typedRef.current = new window.Typed('.multiple-text', {
          strings: [
            'Sajini Weerasinghe',
            'Web Developer',
            'Frontend Developer',
            'Software Engineer',
            'Content Writer',
          ],
          typeSpeed: 70,
          backSpeed: 50,
          backDelay: 800,
          loop: true,
          showCursor: true,
          cursorChar: '|',
        });
      }
    };

    const existingScript = document.querySelector('script[src*="typed.js"]');

    if (existingScript) {
      if (window.Typed) {
        initTyped();
      } else {
        existingScript.addEventListener('load', initTyped, { once: true });
      }
    } else {
      script = document.createElement('script');
      script.src = 'https://unpkg.com/typed.js@2.1.0/dist/typed.umd.js';
      script.async = true;
      script.onload = initTyped;
      document.body.appendChild(script);
    }

    return () => {
      if (typedRef.current) {
        typedRef.current.destroy();
        typedRef.current = null;
      }
      if (script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <section className="home" id="home">
      <div className="home-img">
        <img src={heroImg} alt="Sajini Weerasinghe" />
      </div>

      <div className="home-content">
        <h1 className="hero-welcome">Hello, I'm <br /></h1>
        <h1>
          <span className="multiple-text"> </span>
        </h1>
        <p>I'm an aspiring software engineer. I love writing about technology and programming.</p>

        <div className="social-media">
          <a href="https://www.facebook.com/share/1YYedMutSN/" target="_blank" rel="noopener noreferrer">
            <i className="bx bxl-facebook" />
          </a>
          <a href="https://www.instagram.com/sajiniweerasinghe?igsh=MTZnMjNzbXhzZnlucw==" target="_blank" rel="noopener noreferrer">
            <i className="bx bxl-instagram" />
          </a>
          <a href="https://www.linkedin.com/in/sajiniweerasinghe/" target="_blank" rel="noopener noreferrer">
            <i className="bx bxl-linkedin" />
          </a>
          <a href="https://github.com/SajiniWeerasinghe" target="_blank" rel="noopener noreferrer">
            <i className="bx bxl-github" />
          </a>
          <a href="https://medium.com/@sajiniweerasinghe" target="_blank" rel="noopener noreferrer">
            <i className="bx bxl-medium" />
          </a>
        </div>

        <a href={cvFile} download="Sajini-Weerasinghe-CV" className="btn">
          Download CV
        </a>
      </div>
    </section>
  );
};

export default Hero;
