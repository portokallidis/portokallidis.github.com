import { Link } from 'react-router';
import { contact } from '../content';
import { PixelIcon, WindowTitle } from './Desktop';
import type { Project } from '../content';

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  const path = diagonal ? 'M5 19 19 5M6 5h13v13' : 'M3 12h17m-7-7 7 7-7 7';
  return <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={path} /></svg>;
}

export function Brand() {
  return <Link className="brand" to="/" aria-label="nporto.com, home">
    <img className="brand-mark" src="/brand/nporto-logo.png" width="35" height="39" alt="" />
  </Link>;
}

export function Portrait({ cover = false }: { cover?: boolean }) {
  return <img
    className={cover ? 'portrait cover-portrait' : 'portrait about-portrait'}
    src="/art/nick-portrait.webp"
    srcSet="/art/nick-portrait-480.webp 480w, /art/nick-portrait.webp 800w"
    sizes={cover ? '(max-width: 680px) 55vw, (max-width: 1150px) 40vw, 490px' : '(max-width: 680px) 260px, 340px'}
    width="800" height="800" fetchPriority={cover ? 'high' : undefined}
    alt="Ink portrait of Nick Portokallidis"
  />;
}

export function Contact() {
  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="frame window contact-window">
      <WindowTitle as="h2" icon="mail"><span id="contact-title">Say hello.</span></WindowTitle>
      <div className="contact-inner">
        <p>Have a project or a question in mind? I’d love to hear about it.</p>
        <a className="key button primary-key" href={'mailto:' + contact.email}><span className="key-cap"><PixelIcon name="mail" />Email me</span></a>
      </div>
    </div>
  </section>;
}

export function ProjectStory({ project }: { project: Project }) {
  return <article className="project-story" id={project.slug}>
    <Link className="project-row" to={'/work/' + project.slug}>
      <div className="project-id"><span className="metadata">{project.domain}</span><h3>{project.name}</h3></div>
      <p>{project.title}</p>
      <span className="metadata project-date">{project.dateLabel}</span>
      <span className="row-arrow"><Arrow diagonal /></span>
    </Link>
  </article>;
}
