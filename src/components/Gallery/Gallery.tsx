import React from 'react';
import { IonIcon } from '@ionic/react';
import { NailDesign } from '../../data/gallery';
import { useIntersectionObserver } from '../../hooks/useScroll';
import './Gallery.css';

interface GalleryProps {
  items: NailDesign[];
}

const GalleryItem: React.FC<{ item: NailDesign; index: number }> = ({ item, index }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`gallery-item ${isVisible ? 'gallery-item--visible' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="gallery-card">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="gallery-image"
        />
        <div className="gallery-overlay">
          <span className="gallery-category">{item.category}</span>
          <h3 className="gallery-title">{item.title}</h3>
        </div>
      </div>
    </div>
  );
};

const Gallery: React.FC<GalleryProps> = ({ items }) => {
  return (
    <section id="galeria" className="gallery-section">
      <div className="gallery-grid">
        {items.map((item, index) => (
          <GalleryItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
};

export default React.memo(Gallery);
