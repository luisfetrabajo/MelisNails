import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const offset = rect.top * -0.3;
        setParallaxOffset(offset);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToServices = () => {
    const el = document.querySelector('#servicios');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToReserve = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="hero" ref={heroRef}>
      <div
        className="hero-bg"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=80"
          alt="Melis Nails Studio - Nail art elegante"
          loading="eager"
          className="hero-bg-img"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-badge animate-fade-in">
          <span className="badge-line" />
          <span className="badge-text">Premium Nails Studio</span>
          <span className="badge-line" />
        </div>
        <h1 className="hero-title animate-fade-in-up">
          Melis Nails
          <span className="hero-title-accent"> Studio</span>
        </h1>
        <p className="hero-subtitle animate-fade-in-up delay-1">
          Tu mejor versión, hasta en los detalles
        </p>

        <div className="hero-actions animate-fade-in-up delay-2">
          <button className="hero-btn hero-btn--primary" onClick={scrollToReserve}>
            Reservar Cita
          </button>
          <button className="hero-btn hero-btn--secondary" onClick={scrollToServices}>
            Ver Servicios
          </button>
        </div>
      {/*   <div className="hero-scroll-indicator animate-fade-in delay-3">
          <div className="scroll-line" />
          <span className="scroll-text">Scroll</span>
        </div> */}
      </div>
    </section>
  );
};

export default React.memo(Hero);
