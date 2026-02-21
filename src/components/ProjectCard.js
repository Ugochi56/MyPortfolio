import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title, description, link, tags = [], onTagClick }) => {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags-container">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="tag"
            onClick={() => onTagClick && onTagClick(tag)}
          >
            {tag}
          </span>
        ))}
      </div>
      <a href={link} target="_blank" rel="noreferrer">View Project</a>
    </div>
  );
};

export default ProjectCard;
