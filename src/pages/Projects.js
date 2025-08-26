import React from 'react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const projects = [
  {
    title: 'SmartGuard',
    description: 'SmartGuard Pro is an AI-powered network intrusion detection and vulnerability analysis system built with Flask. It allows users to upload .pcapng or .csv network capture files and generates a detailed report highlighting suspicious activities, protocols, and threat patterns — all via a sleek web dashboard.',
    link: 'https://github.com/Ugochi56/SmartGuard' // replace with live/demo link if available
  },
  {
    title: 'PacketReaper',
    description: 'PacketReaper is a powerful and versatile MITM (Man-In-The-Middle) helper tool designed for Linux environments. It automates network scanning, live host discovery, ARP spoofing, and IP forwarding setup to enable effective full-duplex ARP spoofing attacks for authorized security testing.',
    link: 'https://github.com/Ugochi56/PacketReaper'
  },
  {
    title: 'QuotesApp',
    description: 'QuotesApp is a simple Android application that displays random inspirational and motivational quotes. It was built as a group project using Android Studio.',
    link: 'https://github.com/Ayoyis/QuotesApp'
  },
];

const Projects = () => {
  return (
    <div className="page-container">
      <h1 className="glitch" data-text="My Projects">My Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
