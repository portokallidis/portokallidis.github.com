import { Link } from 'react-router';
import { Arrow, TextLink, Contact, Portrait, ProjectLogo } from '../components/Shared';
import RollingText from '../components/RollingText';
import { researchRole, sylvaLogo, thrombusLogo } from '../content';
import { taglineLines } from '../route-manifest';

export default function Home() {
  return <>
    <section className="cover frame" aria-labelledby="cover-title">
      <Portrait cover />
      <h1 id="cover-title">Hi, I’m <em>Nick Portokallidis</em><span className="stop">.</span></h1>
      <p className="cover-lead">I write software and research papers.</p>
      <p className="cover-intro"><span>{taglineLines[0]}</span>{' '}<span>{taglineLines[1]}</span></p>
      <div className="cover-links">
        <a className="key" href="#selected-work"><span className="key-cap">See my work <Arrow down /></span></a>
        <TextLink to="/about/">About me</TextLink>
      </div>
    </section>
    <RollingText />
    <section className="section frame selected" id="selected-work" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Selected work</h2><TextLink to="/work/">All projects</TextLink></div>
      <div className="features">
        <article className="feature"><Link className="feature-link" to="/work/sylva/">
          <div className="feature-copy"><p className="metadata">Education · Technical lead</p><h3>SYLVA AG <Arrow diagonal /></h3><p>I led development of tools for teachers to create courses, teach classes, and grade student work.</p></div>
          <ProjectLogo {...sylvaLogo} />
        </Link></article>
        <article className="feature"><Link className="feature-link" to="/work/thrombus-plus/">
          <div className="feature-copy"><p className="metadata">Healthcare · {researchRole}</p><h3>ThrombUS+ <Arrow diagonal /></h3><p>I worked on the sensors and software behind a wearable system for research into deep vein thrombosis.</p></div>
          <ProjectLogo {...thrombusLogo} />
        </Link></article>
      </div>
    </section>
    <section className="section frame experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience in brief</h2>
      <div className="experience-links">
        <Link to="/work/sylva/"><strong>Software leadership</strong><span>Architecture, code reviews, and hands-on delivery.{'\u00a0'}<Arrow diagonal /></span></Link>
        <Link to="/work/thrombus-plus/"><strong>Systems integration</strong><span>Connecting wearable sensors to software.{'\u00a0'}<Arrow diagonal /></span></Link>
        <Link to="/about/#publications"><strong>Published AI research</strong><span>Datasets for testing models on ultrasound video.{'\u00a0'}<Arrow diagonal /></span></Link>
      </div>
      <p className="paper-note"><a href="https://doi.org/10.5220/0014741500004070">Read my paper on benchmarking ultrasound AI <Arrow diagonal /></a></p>
    </section>
    <Contact />
  </>;
}
