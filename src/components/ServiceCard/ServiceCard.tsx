import React from 'react';
import { IonIcon } from '@ionic/react';
import { Service } from '../../data/services';
import { useIntersectionObserver } from '../../hooks/useScroll';
import './ServiceCard.css';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`service-card ${isVisible ? 'service-card--visible' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="service-card-inner">
        <div className="service-icon-wrapper">
          <IonIcon icon={service.icon} className="service-icon" />
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
        <button className="service-btn">
          Ver más
          <span className="service-btn-arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default React.memo(ServiceCard);
