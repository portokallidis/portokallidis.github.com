import { practiceAreas } from '../content';

export default function RollingText() {
  const tags = practiceAreas.map(label => <li key={label}>{label}</li>);
  return <div className="ticker" role="region" aria-label="Areas of practice" tabIndex={0}>
    <div className="ticker-track">
      <ul className="type-strip" role="list">{tags}</ul>
      <ul className="type-strip" aria-hidden="true">{tags}</ul>
    </div>
  </div>;
}
