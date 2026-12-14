import { Fragment, useId, useRef } from "react";
import { archive, projects } from "../data/projects";
import { Icon } from "./Icon";
import "./Projects.css";
import SectionHead from "./SectionHead";

// Visit live and Source buttons, shared by the card face and its case study
const ProjectLinks = ({ project }) => (
  <div className="links">
    {project.live && (
      <a className="btn solid" href={project.live} aria-label={`${project.title} live site`}>
        Visit live <Icon name="ext" size={14} />
      </a>
    )}
    {project.source && (
      <a className="btn" href={project.source} aria-label={`${project.title} source code`}>
        <Icon name="gh" size={16} /> Source
      </a>
    )}
  </div>
);

// A modal dialog. The browser handles Esc and returns focus to the trigger.
const CaseStudy = ({ project, ref, titleId }) => (
  <dialog
    ref={ref}
    className="study"
    aria-labelledby={titleId}
    onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} // backdrop click
  >
    <button className="icon-btn close" type="button" aria-label="Close case study" onClick={() => ref.current.close()}>
      <Icon name="x" />
    </button>
    <div className="visual">
      <img className="glow" src={project.image} alt="" loading="lazy" />
      <img className="art" src={project.image} alt="" loading="lazy" />
    </div>
    <div className="content">
      <h4>
        {project.category} · {project.kind}
      </h4>
      <h3 id={titleId}>{project.title}</h3>
      <div className="decision">
        <h4>Key decision</h4>
        <p>{project.keyDecision}</p>
      </div>
      <dl className="study-facts">
        {project.facts.map(([label, text]) => (
          <Fragment key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </Fragment>
        ))}
      </dl>
      <h4>Stack</h4>
      <ul className="chips">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <ProjectLinks project={project} />
    </div>
  </dialog>
);

const ProjectCard = ({ project }) => {
  const studyRef = useRef(null);
  const titleId = useId();

  return (
    <article className="card glass hoverable">
      <div className="shot">
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        <span className="kinds">
          <span className="kind">{project.category}</span>
          <span className="kind type">{project.kind}</span>
        </span>
      </div>
      <div className="body">
        <h3>{project.title}</h3>
        <p className="one">{project.summary}</p>
        <ul className="chips">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="face-actions">
          <ProjectLinks project={project} />
          <button className="more" type="button" aria-haspopup="dialog" onClick={() => studyRef.current.showModal()}>
            <span>Case study</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <CaseStudy project={project} ref={studyRef} titleId={titleId} />
    </article>
  );
};

const Projects = () => {
  return (
    <section id="projects" aria-labelledby="proj-h">
      <div className="wrap reveal">
        <SectionHead number="04" label="projects" title="Projects" id="proj-h" />
        <div className="cards">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        <div className="archive-head">
          <h3>Archive</h3>
          <span className="archive-count">
            {archive.length} smaller builds
          </span>
        </div>
        <ul className="archive">
          {archive.map((a) => (
            <li key={a.title}>
              <span className="nm">{a.title}</span>
              <span className="ds">{a.summary}</span>
              <span className="lk">
                {a.live && (
                  <a className="icon-btn" href={a.live} aria-label={`${a.title} live site`}>
                    <Icon name="ext" />
                  </a>
                )}
                {a.source && (
                  <a className="icon-btn" href={a.source} aria-label={`${a.title} source code`}>
                    <Icon name="gh" />
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
