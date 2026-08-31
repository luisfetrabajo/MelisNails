import React from 'react';
import { IonIcon } from '@ionic/react';
import {
  callOutline,
  locationOutline,
  timeOutline,
  logoInstagram,
  logoFacebook,
} from 'ionicons/icons';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="footer-logo">Melis Nails</h2>
          <p className="footer-logo-sub">Studio</p>
          <p className="footer-tagline">
            Tu mejor versión, hasta en los detalles
          </p>
        </div>

        <div className="footer-info">
          <div className="footer-info-item">
            <IonIcon icon={callOutline} className="footer-icon" />
            <div>
              <span className="footer-info-label">Teléfono</span>
              <a href="tel:+41772124657" className="footer-info-value">
                +41 77 212 46 57
              </a>
            </div>
          </div>

          <div className="footer-info-item">
            <IonIcon icon={locationOutline} className="footer-icon" />
            <div>
              <span className="footer-info-label">Ubicación</span>
              <span className="footer-info-value">Ginebra, Suiza</span>
            </div>
          </div>

          <div className="footer-info-item">
            <IonIcon icon={timeOutline} className="footer-icon" />
            <div>
              <span className="footer-info-label">Horario</span>
              <span className="footer-info-value">Lun - Dom: 09:00 - 19:00</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} Melia Nails Studio. Todos los derechos reservados.
        </p>
        <div className="footer-social">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Instagram"
          >
            <IonIcon icon={logoInstagram} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="Facebook"
          >
            <IonIcon icon={logoFacebook} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
