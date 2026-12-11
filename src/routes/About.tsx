import { Link } from 'react-router';
import { contact, education, practiceAreas, publications } from '../content';
import { displayPreferredName } from '../display-name';
import { Arrow, Contact, Portrait } from '../components/Shared';
import { portfolioTagline, siteOrigin } from '../route-manifest';

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteOrigin + '/about/',
  mainEntity: {
    '@type': 'Person', '@id': siteOrigin + '/about/#nick', name: 'Nick Portokallidis',
    url: siteOrigin + '/', description: portfolioTagline, image: siteOrigin + '/art/nick-portrait.webp',
    sameAs: [contact.github], knowsAbout: practiceAreas,
  },
};

export default function About() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
    <div className="frame inner-page about-page">
      <h1>About Me<span className="stop" aria-hidden="true">.</span></h1>
      <header className="about-intro" id="approach">
        <div>
          <p className="standfirst">I came to software through mathematics. I’ve since built applications, led development teams, and published research with people from several fields.</p>
          <p>At <Link to="/work/sylva/">SYLVA AG</Link>, I spent seven years leading the development of tools for teachers. I worked on the architecture, reviewed code, and built the platform alongside the team.</p>
          <p>In healthcare research, I’ve helped connect wearable sensors with software and co-authored a dataset paper on evaluating AI with ultrasound video. <Link to="/work/thrombus-plus/">Read about ThrombUS+ <Arrow diagonal /></Link></p>
        </div>
        <Portrait />
      </header>
      <section className="bio-section" id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education<span>.</span></h2>
        <ul className="record-list">{education.map(item => <li key={item.title}>
          <span className="metadata">{item.dates.replace('-', '–')}</span>
          <div><h3>{item.title}</h3><p>{item.institution}</p></div>
        </li>)}</ul>
      </section>
      <section className="bio-section" id="publications" aria-labelledby="publications-title">
        <h2 id="publications-title">Publications<span>.</span></h2>
        <ul className="record-list">{publications.map(item => <li key={item.title}>
          <span className="metadata">{item.year}</span>
          <div>
            <h3>{item.url ? <a href={item.url}>{item.title} <Arrow diagonal /></a> : item.title}</h3>
            <p>{displayPreferredName(item.authors)}</p>
            <p className="venue">{item.venue}</p>
          </div>
        </li>)}</ul>
      </section>
    </div>
    <Contact />
  </>;
}
