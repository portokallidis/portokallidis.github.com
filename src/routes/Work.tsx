import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { featuredProjects, projects } from '../content';
import { Contact, ProjectLogo, ProjectStory } from '../components/Shared';
import { domains, parseDomain } from '../validation';

export default function Work() {
  const [params, setParams] = useSearchParams();
  // Prerender the complete index, including on hosts that serve the same HTML for every query.
  const [domain, setDomain] = useState('All');
  useEffect(() => setDomain(parseDomain(params.get('domain'))), [params]);
  const matchesDomain = (project: typeof projects[number]) => domain === 'All' || project.domain === domain;
  const filtered = projects.filter(matchesDomain);

  return <>
    <div className="frame inner-page">
      <header className="page-intro">
        <h1>Project index<span className="stop">.</span></h1>
        <p>Browse by field to see what I contributed to each project.</p>
      </header>
      <div className="filter-bar">
        <label htmlFor="domain">Filter by field</label>
        <select id="domain" value={domain} onChange={event => {
          const next = parseDomain(event.target.value);
          setDomain(next);
          setParams(next === 'All' ? {} : { domain: next });
        }}>
          {domains.map(item => <option key={item} value={item}>{item === 'All' ? 'All fields' : item}</option>)}
        </select>
        <span className="visually-hidden" role="status">{domain === 'All' ? 'All projects' : domain + ' projects'}</span>
      </div>
      <noscript><p>All projects are listed below. Turn on JavaScript to filter by field.</p></noscript>
      <section className="project-index" aria-label="Project contributions">
        <h2 className="visually-hidden">Project contributions</h2>
        {featuredProjects.filter(matchesDomain).map(project => <ProjectStory key={project.slug} project={project} />)}
        {filtered.filter(project => !project.featured).map(project =>
          <details className="index-detail" key={project.slug} id={project.slug}>
            <summary>
              <span className="project-id"><span className="metadata">{project.domain}</span><strong>{project.name}</strong></span>
              <span className="index-title">{project.title}</span>
              <ProjectLogo {...project.logo} />
              <span className="metadata project-date">{project.dateLabel}</span>
              <span className="detail-sign" aria-hidden="true" />
            </summary>
            <div className="project-detail-copy">
              <p>{project.summary}</p>
              <p className="metadata">{project.technologies.join(' · ')}</p>
            </div>
          </details>
        )}
      </section>
    </div>
    <Contact />
  </>;
}
