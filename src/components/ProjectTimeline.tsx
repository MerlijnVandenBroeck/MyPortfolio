import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { type Project } from "../data/projects";
import { Reveal } from "./Reveal";
import { ProjectTeamCredits } from "./ProjectTeamCredits";

// Deliberate, repeatable irregularity: checkpoints keep their positions on reload.
const placements = [
  { column: 1, offset: 0 },
  { column: 9, offset: 12 },
  { column: 2, offset: 0 },
  { column: 8, offset: 24 },
  { column: 1, offset: 8 },
  { column: 9, offset: 0 },
  { column: 3, offset: 16 },
];

export function ProjectTimeline({ project, onOpenImage }: {
  project: Project;
  onOpenImage: (src: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState("");
  const steps = project.timeline ?? [];

  useLayoutEffect(() => {
    const list = root.current;
    if (!list) return;
    const measure = () => {
      const bounds = list.getBoundingClientRect();
      const phone = window.matchMedia("(max-width: 640px)").matches;
      const points = Array.from(list.querySelectorAll<HTMLElement>("[data-project-checkpoint]")).map((node) => {
        const rect = node.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
      });
      const segments = points.slice(1).map((point, index) => {
        const before = points[index];
        const dx = point.x - before.x;
        const dy = point.y - before.y;
        if (phone) {
          const bend = index % 2 ? -7 : 9;
          return `M ${before.x} ${before.y} C ${before.x + bend} ${before.y + dy * .35}, ${point.x - bend} ${point.y - dy * .35}, ${point.x} ${point.y}`;
        }
        // Longer sideways sweeps and unequal handles avoid a repeating vertical S.
        // Handles stay between checkpoints so the trail remains clear of the copy.
        const reach = [.48, .64, .55][index % 3];
        const rise = [.12, .25, .18][index % 3];
        return `M ${before.x} ${before.y} C ${before.x + dx * reach} ${before.y + dy * rise}, ${point.x - dx * .46} ${point.y - dy * .2}, ${point.x} ${point.y}`;
      });
      setPath(segments.join(" "));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.querySelectorAll(".project-timeline-step, .project-timeline-heading").forEach((node) => observer.observe(node));
    measure();
    return () => observer.disconnect();
  }, [steps]);

  return (
    <section className="project-journey" aria-labelledby="project-journey-heading">
      <header className="project-journey-heading">
        <h2 id="project-journey-heading">The Project Journey</h2>
      </header>
      <div className="project-timeline-canvas" ref={root}>
        <svg className="project-timeline-trail" aria-hidden="true"><path d={path} /></svg>
      <ol className="project-timeline">
        {steps.map((step, index) => (
          <li className={`project-timeline-step${index % 2 ? " is-right" : ""}`} key={step.id} style={{
            "--step-row": index + 1,
            "--step-column": placements[index % placements.length].column,
            "--step-offset": `${placements[index % placements.length].offset}px`,
          } as CSSProperties}>
            <div className="project-timeline-heading">
              <span className="project-checkpoint" data-project-checkpoint aria-hidden="true" />
              <h3 id={`checkpoint-${step.id}`}>{step.title}</h3>
            </div>
            <Reveal className="project-timeline-content">
              {step.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {step.showTeam && <p className="project-timeline-team"><ProjectTeamCredits project={project} /></p>}
              {step.contributions?.length ? <ul className="project-timeline-contributions">
                {step.contributions.map((item) => project.contributions[item] && <li key={item}>{project.contributions[item]}</li>)}
              </ul> : null}
              {step.showResults && <p>{project.results}</p>}
              {step.placeholder && <p className="project-timeline-placeholder">{step.placeholder}</p>}
              {step.gallery?.map((item) => {
                const image = project.gallery[item];
                return image ? <button className="gallery-thumb project-timeline-image" key={image.src} type="button" onClick={() => onOpenImage(image.src)} aria-label={`Open image larger: ${image.alt}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </button> : null;
              })}
              {step.media?.map((media) => <figure className="project-timeline-media" key={media.src}>
                {media.type === "video" ? <video controls playsInline preload="metadata" poster={media.poster} aria-label={media.alt}>
                  <source src={media.src} />
                  {media.captions && <track kind="captions" src={media.captions} srcLang="en" label="English" />}
                </video> : <button className="gallery-thumb project-timeline-image" type="button" onClick={() => onOpenImage(media.src)} aria-label={`Open image larger: ${media.alt}`}>
                  <img src={media.src} alt={media.alt} loading="lazy" />
                </button>}
                {media.caption && <figcaption>{media.caption}</figcaption>}
              </figure>)}
            </Reveal>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
