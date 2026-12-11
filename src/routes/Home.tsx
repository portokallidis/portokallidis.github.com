import { Link } from 'react-router';
import { Arrow, Contact, Portrait } from '../components/Shared';
import { PixelIcon, WindowTitle } from '../components/Desktop';
import RollingText from '../components/RollingText';

function Experience() {
  return <section className="experience frame" aria-label="Experience in brief">
    <Link to="/work/sylva"><strong>Software leadership</strong><span>A teaching platform for SYLVA AG <Arrow diagonal /></span></Link>
    <Link to="/work/thrombus-plus"><strong>Wearable systems</strong><span>Sensor integration with ThrombUS+ <Arrow diagonal /></span></Link>
    <Link to="/about#publications"><strong>Published AI research</strong><span>Ultrasound datasets and models <Arrow diagonal /></span></Link>
  </section>;
}

export default function Home() {
  return <>
    <section className="desktop-scene" aria-labelledby="cover-title">
      <div className="cover frame">
        <details className="intro-window window" open>
          <summary className="titlebar" title="Roll up or open the introduction"><PixelIcon name="window" />Introduction<i className="bar-grip" aria-hidden="true" /><span className="roll-sign" aria-hidden="true" /></summary>
          <div className="intro-body">
            <h1 id="cover-title"><span className="hello">Hi, I’m</span>{' '}<span className="first-name">Nick</span>{' '}<span className="last-name">Portokallidis<span className="name-period">.</span></span></h1>
            <p className="cover-intro">I write code, lead teams, and test ideas. Here are a few things I’ve made along the way.</p>
            <div className="cover-links">
              <a className="key button primary-key" href="#selected-work"><span className="key-cap"><PixelIcon name="folder" />See my work</span></a>
              <Link className="key button" to="/about"><span className="key-cap">About me <Arrow /></span></Link>
            </div>
          </div>
        </details>
        <Portrait cover />
        <Link className="desk-shortcut" to="/about#publications"><PixelIcon name="papers" /><span>Publications</span></Link>
      </div>
    </section>
    <RollingText />
    <Experience />
    <section className="selected frame" id="selected-work" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Selected work<span>.</span></h2><Link className="key text-link" to="/work"><span className="key-cap">All projects <Arrow /></span></Link></div>
      <div className="features">
        <article className="feature sylva"><Link className="feature-link window" to="/work/sylva">
          <WindowTitle as="h3" icon="folder">SYLVA AG · Education</WindowTitle>
          <div className="project-print education-print"><img src="/art/education.webp" alt="" width="860" height="430" loading="lazy" decoding="async" /></div>
          <div className="feature-body"><p className="metadata">Technical lead</p><p>I led development of an education platform where teachers could create courses, teach classes, and grade student work.</p><Arrow diagonal /></div>
        </Link></article>
        <article className="feature thrombus"><Link className="feature-link window" to="/work/thrombus-plus">
          <WindowTitle as="h3" icon="folder">ThrombUS+</WindowTitle>
          <div className="project-print probe-print"><img src="/art/ultrasound.webp" alt="" width="720" height="480" loading="lazy" decoding="async" /></div>
          <div className="feature-body"><p className="metadata">Wearable systems research</p><p>I worked on wearable sensors and software integration in a research project on deep vein thrombosis.</p><Arrow diagonal /></div>
        </Link></article>
      </div>
      <p className="paper-note"><PixelIcon name="document" /><span className="metadata">From my research</span><a href="https://doi.org/10.5220/0014741500004070">A dataset for testing AI on ultrasound video <Arrow diagonal /></a></p>
    </section>
    <Contact />
  </>;
}
