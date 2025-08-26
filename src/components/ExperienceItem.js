// ExperienceItem.js
import React from 'react';
import './ExperienceItem.css';

const ExperienceItem = ({ year, title, description, delay }) => {
  return (
    <div className="experience-item" style={{ animationDelay: `${delay}s` }}>
      <div className="year">{year}</div>
      <div className="details">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ExperienceItem;
