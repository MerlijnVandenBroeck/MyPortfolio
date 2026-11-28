import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Play, ChevronLeft, ChevronRight, X } from "lucide-react";
import { type Project } from "../data/projects";
import { Artwork } from "./Artwork";
import { Reveal } from "./Reveal";
import { ProjectNavigation } from "./ProjectNavigation";
import { ProjectTimeline } from "./ProjectTimeline";
import { ProjectTeamCredits } from "./ProjectTeamCredits";

export function CaseStudyTemplate({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: Project;
  next: Project;
}) {
  return <ProjectCaseStudy project={project} previous={previous} next={next} />;
}

function ProjectCaseStudy({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: Project;
  next: Project;
}) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const galleryImages = [...project.gallery, ...(project.timeline?.flatMap((step) =>
    step.media?.filter((media) => media.type === "image") ?? []) ?? [])];
  const selectedImage = selectedImageIndex === null ? null : galleryImages[selectedImageIndex];
  const lightbox = useRef<HTMLDialogElement>(null);
  const overview = [
    ["Platform", project.platform],
    ["Development", project.timeframe],
    ["Team Size", project.team],
    ["Roles", project.role],
    ["Genre", project.genre],
  ];

  useEffect(() => {
    if (selectedImage && lightbox.current && !lightbox.current.open) {
      lightbox.current.showModal();
    }
  }, [selectedImage]);

  return (
    <article className="case-study case-study-project section">
      <Link className="text-link" to="/?section=work">
        <ArrowLeft aria-hidden="true" size={16} /> BACK TO PROJECTS
      </Link>

      <header className="spindwich-heading">
        <span className="mono accent">{project.category}</span>
        <div className="spindwich-title-row">
          <h1>{project.title}</h1>
          {project.url ? (
            <a className="spindwich-play-link" href={project.url} target="_blank" rel="noreferrer">
              <Play aria-hidden="true" size={15} /> PLAY ON ITCH.IO <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          ) : project.slug !== "artifact-ambush" ? (
            <button className="spindwich-play-link is-pending" type="button" disabled>
              PLAY LINK TO ADD
            </button>
          ) : null}
        </div>
      </header>

      <div className="case-intro">
        <div className="case-intro-media">
          {project.video ? (
            <Artwork key={`${project.slug}-${project.video}`} project={project} allowVideo />
          ) : (
            <div className="spindwich-video-placeholder" role="img" aria-label="Gameplay video placeholder">
              <Play aria-hidden="true" size={38} />
              <span className="mono">GAMEPLAY VIDEO TO ADD</span>
            </div>
          )}
        </div>
        <div className="case-intro-details">
          <section className="spindwich-overview" aria-labelledby="overview-heading">
            <div>
              <h2 id="overview-heading">Overview</h2>
            </div>
            <p className="case-intro-description">{project.description}</p>
            <dl>
              {overview.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {project.software ? (
                <div>
                  <dt className="mono">Software</dt>
                  <dd className="spindwich-software-icons">
                    {project.software.map(({ name, icon }) => (
                      <span
                        key={name}
                        className="spindwich-software-icon"
                        style={{ maskImage: `url("${icon}")` }}
                        role="img"
                        aria-label={name}
                        title={name}
                      />
                    ))}
                  </dd>
                </div>
              ) : (
                <div>
                  <dt className="mono">Software</dt>
                  <dd>{project.tools}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      </div>

      {project.timeline ? (
        <ProjectTimeline project={project} onOpenImage={(src) => {
          const index = galleryImages.findIndex((image) => image.src === src);
          if (index !== -1) setSelectedImageIndex(index);
        }} />
      ) : <>
      <div className="spindwich-copy-grid">
        <Reveal className="spindwich-copy-panel">
          <h2>My Contributions</h2>
          <ul className="spindwich-contributions">
            {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
          </ul>
        </Reveal>
        <Reveal className="spindwich-copy-panel">
          <h2>Results</h2>
          <p>{project.results}</p>
        </Reveal>
        <Reveal className="spindwich-copy-panel">
          <h2>Teammates</h2>
          <p>
            <ProjectTeamCredits project={project} />
          </p>
        </Reveal>
      </div>

      <section className="spindwich-gallery" aria-labelledby="gallery-heading">
        <div className="spindwich-section-heading">
          <h2 id="gallery-heading">Gallery</h2>
        </div>
        <div className={`spindwich-gallery-grid ${project.gallery.length ? "has-gallery" : ""}`}>
          {project.gallery.length ? project.gallery.map(({ src, alt }, index) => (
            <button className="gallery-thumb" type="button" key={src} onClick={() => setSelectedImageIndex(index)} aria-label={`Open image larger: ${alt}`}>
              <img src={src} alt={alt} loading="lazy" />
            </button>
          )) : ["Gameplay screenshot 01", "Gameplay screenshot 02", "Gameplay screenshot 03"].map((label, index) => (
            <div className={`gallery-placeholder gallery-placeholder-${index + 1}`} key={label} role="img" aria-label={label}>
              <span className="mono">{label.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </section>
      </>}

      <dialog className="gallery-lightbox" ref={lightbox} onClose={() => setSelectedImageIndex(null)} onClick={(event) => {
        if (event.target === event.currentTarget) lightbox.current?.close();
      }} onKeyDown={(event) => {
        if (event.key === "ArrowRight") setSelectedImageIndex((index) => index === null ? null : (index + 1) % galleryImages.length);
        if (event.key === "ArrowLeft") setSelectedImageIndex((index) => index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length);
      }}>
        {selectedImage && (
          <>
            <button className="gallery-close text-link mono" type="button" onClick={() => lightbox.current?.close()} autoFocus aria-label="Close image viewer">CLOSE <X aria-hidden="true" size={18} /></button>
            <div className="gallery-lightbox-viewer">
              <button className="gallery-lightbox-arrow" type="button" onClick={() => setSelectedImageIndex((index) => index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length)} aria-label="Previous image">
                <ChevronLeft aria-hidden="true" />
              </button>
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <button className="gallery-lightbox-arrow" type="button" onClick={() => setSelectedImageIndex((index) => index === null ? null : (index + 1) % galleryImages.length)} aria-label="Next image">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>

      {next.slug !== project.slug && <ProjectNavigation previous={previous} next={next} />}
    </article>
  );
}
