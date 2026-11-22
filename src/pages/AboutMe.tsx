import { ArrowUpRight, Image, Linkedin, Mail } from "lucide-react";
import { AboutTimeline } from "../components/AboutTimeline";
import { Reveal } from "../components/Reveal";
import { personal } from "../data/personal";

export function AboutMe() {
  const linkedIn = personal.socials.find(({ label }) => label === "LinkedIn");
  return (
    <section className="section about-page">
      <h1>About me</h1>
      <AboutTimeline>
      <div className="about-stories">
        {personal.aboutSections.map((section, index) => (
            <article key={section.id} className={`about-story-step${index % 2 === 1 ? " about-step-reversed" : ""}`}>
            <span className="about-waypoint" data-waypoint aria-hidden="true"></span>
            <Reveal className={`about-story${index % 2 === 1 ? " about-story-reversed" : ""}`}>
              <div className="about-story-photo">
                {section.photo ? (
                  <img src={section.photo} alt={section.photoAlt} loading="lazy" />
                ) : (
                  <div className="about-photo-placeholder">
                    <Image aria-hidden="true" size={28} strokeWidth={1} />
                    <span>{section.title} photo to be added</span>
                  </div>
                )}
              </div>
              <div className="about-story-copy">
                <h2 id={`about-${section.id}`}>{section.title}</h2>
                {section.text.split("\n\n").map((paragraph) => <p key={paragraph}>{section.id === "random-facts" ? paragraph.split(/(Comic Sans)/).map((part, index) => part === "Comic Sans" ? <span className="comic-sans" key={index}>{part}</span> : part) : paragraph}</p>)}
              </div>
            </Reveal>
            </article>
        ))}
      </div>
      <div className="about-journey-end">
      <span className="about-waypoint about-waypoint-end" data-waypoint aria-hidden="true"></span>
      <Reveal className="about-ending"><p>{personal.aboutEnding}</p></Reveal>
      <Reveal className="about-contact">
        <h2>{personal.aboutContact.heading}</h2>
        <div className="about-contact-actions">
          <a className="button" href={`mailto:${personal.email}`}><Mail aria-hidden="true" size={18} /> {personal.email}</a>
          {linkedIn?.url && <a className="button outline" href={linkedIn.url} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><Linkedin aria-hidden="true" size={18} /> LinkedIn <ArrowUpRight aria-hidden="true" size={16} /></a>}
        </div>
      </Reveal>
      </div>
      </AboutTimeline>
    </section>
  );
}
