import { WindowTitle } from '../components/Desktop';
import Markdown from 'react-markdown';
import { Link } from 'react-router';
import { featuredProjects } from '../content';
import { Arrow, Contact } from '../components/Shared';
import NotFound from './NotFound';

export function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function CaseStudy({ slug }: { slug: string }) {
  const project = featuredProjects.find(item => item.slug === slug);
  if (!project) return <NotFound />;
  const next = featuredProjects[(featuredProjects.indexOf(project) + 1) % featuredProjects.length];
  const sections = [...project.body.matchAll(/^## (.+)$/gm)].map(match => match[1]);

  return <>
    <div className="frame inner-page">
      <header className="case-intro">
        <WindowTitle icon="document">{project.name}.</WindowTitle>
        <Link className="key back-link" to="/work"><span className="key-cap"><Arrow /> Project index</span></Link>
        <p className="standfirst">{project.title}</p>
        <dl className="case-facts">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>Period</dt><dd>{project.dateLabel}</dd></div>
          <div><dt>Field</dt><dd>{project.domain}</dd></div>
        </dl>
      </header>
      <div className="case-layout">
        <nav className="case-index" aria-label="Case study sections">
          <h2>On this page</h2>
          {sections.map(title => <a key={title} href={'#' + headingId(title)}>{title}</a>)}
        </nav>
        <article className="prose">
          <Markdown skipHtml components={{ h2: ({ children }) => <h2 id={headingId(String(children))}>{children}</h2> }}>{project.body}</Markdown>
        </article>
      </div>
      <Link className="next-project" to={'/work/' + next.slug}>
        <span className="metadata">Next project</span><strong>{next.name}</strong><Arrow />
      </Link>
    </div>
    <Contact />
  </>;
}
