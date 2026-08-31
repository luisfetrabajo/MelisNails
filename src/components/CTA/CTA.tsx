import React from 'react';
import './CTA.css';

const CTA: React.FC = () => {
  const scrollToReserve = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="cta-section">
      <div className="cta-bg-pattern" />
      <div className="cta-content">
        <h2 className="cta-title">
          ¿Lista para unas
          <span className="cta-highlight"> uñas increíbles</span>?
        </h2>
        <p className="cta-text">
          Reserva tu cita ahora y descubre por qué somos la opción premium en Ginebra.
        </p>
        <button className="cta-btn" onClick={scrollToReserve}>
          Reservar Ahora
        </button>
      </div>
    </section>
  );
};

export default React.memo(CTA);
