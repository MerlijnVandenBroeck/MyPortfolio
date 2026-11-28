import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type Project } from "../data/projects";

export function ProjectNavigation({ previous, next }: { previous: Project; next: Project }) {
  return (
    <nav className="project-navigation" aria-labelledby="other-projects-heading">
      <h2 id="other-projects-heading">Other Projects</h2>
      {([previous, next] as const).map((project, index) => {
        const isLeft = index === 0;
        const Arrow = isLeft ? ArrowLeft : ArrowRight;
        return (
          <div
            key={isLeft ? "left" : "right"}
            className={`project-navigation-option ${isLeft ? "is-left" : "is-right"}`}
          >
            <h3>
              <Link className="project-navigation-link" to={`/work/${project.slug}`}>
                <Arrow aria-hidden="true" />
                <span>{project.title}</span>
              </Link>
            </h3>
            <span className="project-navigation-subtitle">
              {project.category.charAt(0) + project.category.slice(1).toLowerCase()}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
