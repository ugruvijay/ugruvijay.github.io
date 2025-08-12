import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: "React News Application",
      description: "Developed and deployed a responsive SPA on AWS which ingests and parses JSON data from multiple news APIs. Seamlessly integrated Bing Autosuggest API to provide search suggestions and autocompletion of query.",
      technologies: ["React", "HTML5", "JavaScript", "CSS", "Sass", "Python", "Flask", "NodeJs", "AWS"],
      image: "/images/projects/news-app.jpg",
      liveUrl: "#",
      githubUrl: "#",
      type: "Web Application"
    },
    {
      title: "Movie Collection Application",
      description: "Developed a responsive webpage that allows user to search for movies and TV shows using TMDB API. Implemented personalized watchlist feature, providing a tailored movie and TV show tracking experience.",
      technologies: ["React", "HTML5", "JavaScript", "JSON", "Bootstrap", "Python", "Flask", "AWS"],
      image: "/images/projects/movie-app.jpg",
      liveUrl: "#",
      githubUrl: "#",
      type: "Web Application"
    },
    {
      title: "Medical Assistance through Remote Service",
      description: "Developed an android application for smartwatch using Bluetooth for communication between watch and external sensors. Implemented programmable electronic fence for protection of users with dementia.",
      technologies: ["Java", "Android", "Bluetooth LE 4.0"],
      image: "/images/projects/medical-app.jpg",
      liveUrl: "#",
      githubUrl: "#",
      type: "Mobile Application"
    },
    {
      title: "Stock Search Application",
      description: "Created an Android application enabling users to search for stock tickers and presented visually appealing charts. Ensured a robust and scalable backend using Node.js on AWS.",
      technologies: ["Java", "Android", "JSON", "HighCharts.js", "NodeJs", "AWS"],
      image: "/images/projects/stock-app.jpg",
      liveUrl: "#",
      githubUrl: "#",
      type: "Mobile Application"
    },
    {
      title: "Full-text Search Engine",
      description: "Designed a search engine web page using Lucene and Pagerank algorithms for ranking search results. Developed web crawler and indexed pages using Apache Solr with Apache Tika for snippet generation.",
      technologies: ["Apache Solr", "Apache Tika", "Lucene", "Pagerank", "jQuery", "Crawler4j"],
      image: "/images/projects/search-engine.jpg",
      liveUrl: "#",
      githubUrl: "#",
      type: "Search Engine"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects__container">
        <div className="section__header">
          <h2 className="section__title">Featured Projects</h2>
          <p className="section__description">
            A collection of projects that showcase my technical skills and problem-solving abilities
          </p>
        </div>

        <div className="projects__grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project__card">
              <div className="project__image">
                <img src={project.image} alt={project.title} />
                <div className="project__overlay">
                  <div className="project__links">
                    <a href={project.liveUrl} className="project__link" target="_blank" rel="noopener noreferrer">
                      <span>Live Demo</span>
                    </a>
                    <a href={project.githubUrl} className="project__link" target="_blank" rel="noopener noreferrer">
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="project__content">
                <div className="project__type">{project.type}</div>
                <h3 className="project__title">{project.title}</h3>
                <p className="project__description">{project.description}</p>

                <div className="project__technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech__tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;