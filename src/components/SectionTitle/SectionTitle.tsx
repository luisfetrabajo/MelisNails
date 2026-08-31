import React from 'react';
import './SectionTitle.css';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  light = false,
}) => {
  return (
    <div className={`section-title ${light ? 'section-title--light' : ''}`}>
      {subtitle && (
        <span className="section-subtitle">{subtitle}</span>
      )}
      <h2 className="section-heading">{title}</h2>
      {description && (
        <p className="section-description">{description}</p>
      )}
      <div className="section-divider">
        <span className="divider-line" />
        <span className="divider-diamond" />
        <span className="divider-line" />
      </div>
    </div>
  );
};

export default React.memo(SectionTitle);
