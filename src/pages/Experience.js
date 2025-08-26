import React from 'react';
import ExperienceItem from '../components/ExperienceItem';
import './Experience.css';

const experiences = [
  { year: '2025', title: 'Cybersecurity Intern - KDALinks', description: 'Worked on network security, intrusion detection, and routing protocols.' },
  { year: '2024', title: 'Campus Ambassador - Cowrywise', description: 'Promoted financial products and helped students with app onboarding.' },
  { year: '2025', title: 'Networking Basics Certification', description: 'Completed Cisco Networking Basics certificate and routing protocols training.' },
];

const Experience = () => {
  return (
    <div className="page-container">
      <h1 className="glitch" data-text="My Experience">My Experience</h1>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <ExperienceItem
            key={index}
            year={exp.year}
            title={exp.title}
            description={exp.description}
            delay={index * 0.5} 
          />
        ))}
      </div>
    </div>
  );
};

export default Experience;
