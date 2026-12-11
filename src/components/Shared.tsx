import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router';
import { contact } from '../content';
import type { Project } from '../content';
import { trackPortraitGaze } from '../portrait-gaze';

export function Arrow({ diagonal = false, down = false }: { diagonal?: boolean; down?: boolean }) {
  const path = diagonal ? 'M5 19 19 5M6 5h13v13' : 'M3 12h17m-7-7 7 7-7 7';
  return <svg className={down ? "arrow arrow-down" : "arrow"} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={path} /></svg>;
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children} <Arrow diagonal /></Link>;
}

export function Brand() {
  return <Link className="brand" to="/" aria-label="nporto.com, home">
    <img className="brand-mark" src="/brand/nporto-logo.png" width="35" height="39" alt="" />
  </Link>;
}

export function Portrait({ cover = false }: { cover?: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  const eyes = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (image.current && eyes.current) return trackPortraitGaze(image.current, eyes.current);
  }, []);
  return <span className={cover ? 'portrait cover-portrait' : 'portrait about-portrait'}>
    <img
      ref={image}
      src="/art/nick-portrait.webp"
      srcSet="/art/nick-portrait-480.webp 480w, /art/nick-portrait.webp 800w"
      sizes={cover ? '(max-width: 690px) 155px, 210px' : '(max-width: 690px) 180px, 288px'}
      width="800" height="800" fetchPriority={cover ? 'high' : undefined}
      alt="Ink portrait of Nick Portokallidis"
    />
    <canvas ref={eyes} className="portrait-eyes" width="800" height="800" aria-hidden="true" />
  </span>;
}

export function ProjectLogo({ src, width, height, alt = '' }: Project['logo']) {
  return <img className="project-logo" src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />;
}

export function Contact() {
  return <section className="contact-section frame" id="contact" aria-labelledby="contact-title">
    <div><h2 id="contact-title">Say <em>hello</em><span className="stop">.</span></h2>
      <p>Have a project or a question in mind? I’d love to hear about it.</p></div>
    <a className="key" href={'mailto:' + contact.email}><span className="key-cap">Email me <Arrow diagonal /></span></a>
  </section>;
}

export function ProjectStory({ project }: { project: Project }) {
  return <article className="project-story" id={project.slug}>
    <Link className="project-row" to={`/work/${project.slug}/`}>
      <div className="project-id"><span className="metadata">{project.domain}{project.classification === 'research' && ' · ' + project.role}</span><h3>{project.name}</h3></div>
      <p>{project.title}</p>
      <ProjectLogo {...project.logo} />
      <span className="metadata project-date">{project.dateLabel}</span>
      <span className="row-arrow"><Arrow diagonal /></span>
    </Link>
  </article>;
}
