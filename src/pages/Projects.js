import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const projects = [
  {
    title: 'SmartGuard',
    description: 'SmartGuard Pro is an AI-powered network intrusion detection and vulnerability analysis system built with Flask. It allows users to upload .pcapng or .csv network capture files and generates a detailed report highlighting suspicious activities, protocols, and threat patterns — all via a sleek web dashboard.',
    link: 'https://github.com/Ugochi56/SmartGuard',
    tags: ['Python', 'Flask', 'AI']
  },
  {
    title: 'PacketReaper',
    description: 'PacketReaper is a powerful and versatile MITM (Man-In-The-Middle) helper tool designed for Linux environments. It automates network scanning, live host discovery, ARP spoofing, and IP forwarding setup to enable effective full-duplex ARP spoofing attacks for authorized security testing.',
    link: 'https://github.com/Ugochi56/PacketReaper',
    tags: ['Python', 'Linux', 'Security']
  },
  {
    title: 'Vertex',
    description: 'Vertex Programming Language – a minimal compiled language targeting Python.',
    link: 'https://github.com/Ugochi56/Vertex',
    tags: ['Python', 'Compiler']
  },
  {
    title: 'Lumina',
    description: 'A web project built with HTML.',
    link: 'https://github.com/Ugochi56/Lumina',
    tags: ['HTML']
  },
  {
    title: 'MyPortfolio',
    description: 'Personal portfolio website showcasing my projects and skills.',
    link: 'https://github.com/Ugochi56/MyPortfolio',
    tags: ['JavaScript', 'React']
  },
  {
    title: 'SmartCalc',
    description: 'A calculator application built with kvlang.',
    link: 'https://github.com/Ugochi56/SmartCalc',
    tags: ['kvlang']
  },
  {
    title: 'fxcrypto-backend',
    description: 'Backend for fxcrypto application built with Python.',
    link: 'https://github.com/Ugochi56/fxcrypto-backend',
    tags: ['Python']
  },
  {
    title: 'User-Information-Management-System',
    description: 'A system to manage user information built with C++.',
    link: 'https://github.com/Ugochi56/User-Information-Management-System',
    tags: ['C++']
  },
  {
    title: 'QuotesApp',
    description: 'QuotesApp is a simple Android application that displays random inspirational and motivational quotes. It was built as a group project using Android Studio.',
    link: 'https://github.com/Ayoyis/QuotesApp',
    tags: ['Android', 'Java']
  },
];

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState(null);

  // Get unique tags
  const allTags = [...new Set(projects.flatMap(project => project.tags))];

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = activeTag ? project.tags.includes(activeTag) : true;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="page-container">
      <h1 className="glitch" data-text="My Projects">My Projects</h1>

      <div className="filters-section">
        <input
          type="text"
          placeholder="Search projects..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="tags-filter">
          <button
            className={`filter-btn ${activeTag === null ? 'active' : ''}`}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-btn ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
            tags={project.tags}
            onTagClick={setActiveTag}
          />
        ))}
        {filteredProjects.length === 0 && (
          <p className="no-results">No projects found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Projects;
