import React from 'react';
import './Experience.css';

const Experience = () => {
  const experienceData = [
    {
      company: "Qualcomm Technologies Inc.",
      position: "Engineer",
      duration: "June 2021 - December 2023",
      location: "San Diego, California",
      achievements: [
        "Developed web-based full-stack end to end system with 100+ distributed computing nodes across different geographical areas; 40+ requests types are supported with 1.4 million visits till date.",
        "Redesigned the database layer by creating a distributed message queue to reduce database polling latency by 80%",
        "Engineered a robust tool to decode protobuf map data, resulting in a 25% reduction in horizontal error",
        "Designed multiple location analysers which extracts stats within 4 seconds from more than 3 million log packets"
      ],
      technologies: ["C#", "React", "MySQL", "Docker", "Python", "RabbitMQ", "C++"]
    },
    {
      company: "Qualcomm Technologies Inc.",
      position: "Interim Engineering Intern",
      duration: "May 2020 - August 2020",
      location: "San Diego, California",
      achievements: [
        "Led development of system tool and automation framework, achieving 50% reduction in testing time",
        "Reduced process workflow time by 90% by creating a scalable ETL and visualization pipeline",
        "Extracted statistical data from data warehouse and transformed them into actionable insights",
        "Designed an interactive dashboard to provide at-a-glance view of KPIs"
      ],
      technologies: ["C#", "Python", "MySQL", "JavaScript", "React"]
    },
    {
      company: "Robert Bosch Engineering and Business Solutions",
      position: "Associate Software Engineer",
      duration: "August 2016 - July 2018",
      location: "Bengaluru, India",
      achievements: [
        "Developed and owned 6 new user interfaces for efficient handling and diagnostics of spot welding",
        "Ensured load time to be within 2 seconds using data virtualization and incremental loading",
        "Improved productivity by 30 man-hours by proposing and implementing code generation tool"
      ],
      technologies: ["C# WPF", "Python"]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience__container">
        <div className="section__header">
          <h2 className="section__title">Work Experience</h2>
          <p className="section__description">
            My professional journey in software engineering
          </p>
        </div>

        <div className="timeline">
          {experienceData.map((job, index) => (
            <div key={index} className="timeline__item">
              <div className="timeline__marker"></div>
              <div className="timeline__content">
                <div className="job__header">
                  <h3 className="job__position">{job.position}</h3>
                  <div className="job__company">{job.company}</div>
                  <div className="job__meta">
                    <span className="job__duration">{job.duration}</span>
                    <span className="job__location">{job.location}</span>
                  </div>
                </div>

                <div className="job__achievements">
                  <ul>
                    {job.achievements.map((achievement, achIndex) => (
                      <li key={achIndex}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="job__technologies">
                  {job.technologies.map((tech, techIndex) => (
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

export default Experience;