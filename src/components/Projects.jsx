import { ArrowUpRight } from 'lucide-react'
import projects from '../projects.json'

export default function Projects() {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <h2 className="content-section__title" id="projects-title">Projects</h2>
      <div className="project-list">
        {projects.map((project) => (
          <a
            className="project-entry"
            href={project.link}
            key={project.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}: ${project.desc} (opens in a new tab)`}
          >
            <div className="project-entry__image">
              <img src={project.logo} alt="" loading="lazy" />
            </div>
            <div className="project-entry__content">
              <div className="project-entry__title">
                <h3>{project.name}</h3>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
              <p>{project.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
