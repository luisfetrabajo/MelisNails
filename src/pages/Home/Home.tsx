import React from 'react';
import { IonPage, IonContent } from '@ionic/react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Gallery from '../../components/Gallery/Gallery';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import CTA from '../../components/CTA/CTA';
import Footer from '../../components/Footer/Footer';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import { services } from '../../data/services';
import { galleryItems } from '../../data/gallery';
import { useIntersectionObserver } from '../../hooks/useScroll';
import './Home.css';

const AboutSection: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  const features = [
    { icon: '♡', text: 'Atención personalizada' },
    { icon: '✦', text: 'Materiales premium' },
    { icon: '◈', text: 'Esterilización profesional' },
    { icon: '🚚', text: 'Servicio a domicilio' },
  ];

  return (
    <div ref={ref} className={`about ${isVisible ? 'about--visible' : ''}`}>
      <div className="about-image-col">
        <div className="about-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
            alt="Melis Nails Studio interior"
            loading="lazy"
            className="about-image"
          />
          <div className="about-image-accent" />
        </div>
      </div>
      <div className="about-content-col">
        <span className="about-label">Sobre el Estudio</span>
        <h2 className="about-title">Donde la elegancia se encuentra con la arte</h2>
        <p className="about-text">
          En Melis Nails Studio creemos que cada detalle cuenta. Nuestro estudio
          combina técnicas de vanguardia con una atención personalizada para
          crear diseños que reflejen tu estilo único.
        </p>
        <ul className="about-features">
          {features.map((f, i) => (
            <li key={i} className="about-feature">
              <span className="about-feature-icon">{f.icon}</span>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ScheduleSection: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver();

  const scrollToReserve = () => {
    const el = document.querySelector('#contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={ref} className={`schedule ${isVisible ? 'schedule--visible' : ''}`}>
      <div className="schedule-card">
        <div className="schedule-icon">⏱</div>
        <h3 className="schedule-title">Horarios</h3>
        <p className="schedule-days">Lunes a Domingos</p>
        <p className="schedule-hours">09:00 – 19:00 hs</p>
        <button className="schedule-btn" onClick={scrollToReserve}>
          Agendar Ahora
        </button>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <IonPage>
      <Header />
      <IonContent>
        <Hero />

        <section id="servicios" className="section-padding">
          <SectionTitle
            subtitle="Lo que ofrecemos"
            title="Servicios Premium"
            description="Cada servicio está diseñado para brindarte una experiencia única y resultados excepcionales."
          />
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </section>

        <section className="section-padding section-nude">
          <SectionTitle
            subtitle="Nuestros trabajos"
            title="Galería de Diseños"
            description="Inspirate con nuestros últimos diseños y descubre lo que podemos crear para ti."
          />
          <Gallery items={galleryItems} />
        </section>

        <section id="sobre" className="section-padding">
          <AboutSection />
        </section>

        <section className="section-padding section-nude">
          <ScheduleSection />
        </section>

        <CTA />
        <Footer />
        <WhatsAppButton />
      </IonContent>
    </IonPage>
  );
};

export default Home;
