import useProjects from "../../controllers/useProjects.js";
import useReveal from "../../controllers/useReveal.js";
import "./Projects.css";

export default function Projects() {
  const projects = useProjects();
  const ref = useReveal();

  return (
    <section id="projetos" className="section" ref={ref}>
      <div className="shell">
        <div className="section__label">03 — Projetos</div>
        <h2 className="section__title">{projects.length} projetos práticos</h2>
        <p className="projects__intro">
          Cada projeto foi uma etapa: do primeiro layout estático até uma aplicação completa com API e banco de dados.
        </p>

        <div className="projects__grid">
          {projects.map(project => (
            <article key={project.id} className="card reveal">
              <div className="card__thumb">
                {project.hasImage ? (
                  <img src={project.image} alt={project.name} />
                ) : (
                  <span className="card__thumb-hint">{project.thumbHint}</span>
                )}
              </div>

              <div className="card__body">
                <div className="card__heading">
                  <span className="card__index">{project.index}</span>
                  <h3 className="card__title">{project.name}</h3>
                </div>

                <p className="card__text">{project.description}</p>

                <div className="card__techs">
                  {project.techs.map(tech => (
                    <span key={tech} className="card__tech">{tech}</span>
                  ))}
                </div>

                <div className="card__links">
                  <a href={project.repo} target="_blank" rel="noreferrer" className="card__link">GitHub</a>
                  {project.hasDemo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="card__link card__link--demo">Ver demo</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
