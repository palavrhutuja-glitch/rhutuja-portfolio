import { hasCaseStudy, otherCaseStudies } from "./projects.js";

export default function StudyNextRead({ currentId, onOpen }) {
  const items = otherCaseStudies(currentId);
  if (!items.length) return null;

  const open = (id) => {
    onOpen?.(id);
  };

  return (
    <section className="study-next" aria-labelledby="study-next-heading">
      <h2 id="study-next-heading">Next read</h2>
      <ul className="study-next-list">
        {items.map((project) => {
          const linked = hasCaseStudy(project.id);
          return (
          <li key={project.id}>
            <article
              className={linked ? "study-next-card" : "study-next-card is-project-only"}
              onClick={() => open(project.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  open(project.id);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <div className="study-next-media">
                <img src={project.image} alt="" />
              </div>
              <div className="study-next-copy">
                <h3>{project.title}</h3>
                <ul className="study-next-tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className="study-next-cta">
                  {linked ? "View case study" : "View project"}
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
          </li>
          );
        })}
      </ul>
    </section>
  );
}