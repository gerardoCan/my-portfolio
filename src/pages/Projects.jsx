// src/pages/Projects.jsx
import { projects } from "../data/projects";

function ProjectCard({ project }) {
  return (
    <article className="card h-100">
      <div className="card-body d-flex flex-column">
        <h3 className="card-title h5">{project.title}</h3>
        <p className="card-text text-muted mb-2">{project.shortDescription}</p>

        <p className="mb-1">
          <strong>Problem solved:</strong> {project.problem}
        </p>
        <p className="mb-1">
          <strong>My role:</strong> {project.role}
        </p>
        <p className="mb-2">
          <strong>Technologies:</strong> {project.technologies.join(', ')}
        </p>

        {project.details && (
          <ul className="mb-3">
            {project.details.map((d, idx) => (
              <li key={idx}>{d}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          {project.link && (
            <a
              href={project.link}
              className="btn btn-sm btn-primary me-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              className="btn btn-sm btn-outline-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Code
            </a>
          )}
        </div>
      </div>
      {project.year && (
        <div className="card-footer text-muted small">
          {project.type ? `${project.type} · ` : ''}
          {project.year}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section className="container py-5">
      <h1 className="mb-3">Projects</h1>
      <p className="mb-4 text-muted">
        Here are some of my recent Unity projects that highlight my practical skills,
        problem-solving abilities, and enthusiasm for learning.
      </p>

      <div className="row g-4">
        {projects.map((project) => (
          <div key={project.id} className="col-md-6 col-lg-4">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  )
}
