import React, { useState } from 'react';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonMenu,
  IonMenuButton,
  IonButtons,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonPage,
  IonRouterOutlet,
} from '@ionic/react';
import { menuOutline, callOutline, locationOutline, timeOutline } from 'ionicons/icons';
import { useScroll } from '../../hooks/useScroll';
import './Header.css';

const Header: React.FC = () => {
  const { isScrolled } = useScroll(80);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Sobre Mí', href: '#sobre' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <IonMenu contentId="main-content" type="overlay" side="end">
        <IonContent className="menu-content">
          <div className="menu-header">
            <h2 className="menu-logo">Melis Nails</h2>
            <p className="menu-tagline">Studio</p>
          </div>
          <IonList lines="none" className="menu-list">
            {navItems.map((item) => (
              <IonItem
                key={item.href}
                button
                onClick={() => scrollToSection(item.href)}
                detail={false}
                className="menu-item"
              >
                <IonLabel>{item.label}</IonLabel>
              </IonItem>
            ))}
          </IonList>
          <div className="menu-contact">
            <div className="menu-contact-item">
              <IonIcon icon={callOutline} />
              <span>+41 77 212 46 57</span>
            </div>
            <div className="menu-contact-item">
              <IonIcon icon={locationOutline} />
              <span>Ginebra, Suiza</span>
            </div>
            <div className="menu-contact-item">
              <IonIcon icon={timeOutline} />
              <span>Lun - Dom: 09:00 - 19:00</span>
            </div>
          </div>
        </IonContent>
      </IonMenu>

      <IonHeader className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
        <IonToolbar>
          <div className="header-container">
            <div className="header-logo" onClick={() => scrollToSection('#inicio')}>
              <span className="logo-text">Melis Nails</span>
              <span className="logo-subtitle">Studio</span>
            </div>

            <nav className="header-nav" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  className="nav-link"
                  onClick={() => scrollToSection(item.href)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <IonButtons slot="end" className="header-menu-btn">
              <IonMenuButton aria-label="Open menu" />
            </IonButtons>
          </div>
        </IonToolbar>
      </IonHeader>
    </>
  );
};

export default React.memo(Header);
