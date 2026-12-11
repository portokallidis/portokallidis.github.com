const disciplines = ['Software engineering', 'Applied AI', 'Technical leadership', 'Research'];

function TypeStrip() {
  return <div className="type-strip">
    {disciplines.map(label => <span key={label}>
      {label}<svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
        <path d="m12 0 2.2 7.4 6.3-3.9-3.8 6.4L24 12l-7.3 2.1 3.8 6.4-6.3-3.9L12 24l-2.2-7.4-6.3 3.9 3.8-6.4L0 12l7.3-2.1-3.8-6.4 6.3 3.9z" />
      </svg>
    </span>)}
  </div>;
}

export default function RollingText() {
  return <div className="ticker" role="region" aria-label="Areas of practice">
    <p className="visually-hidden">{disciplines.join(', ')}</p>
    <input className="visually-hidden motion-toggle" type="checkbox" id="pause-ticker" aria-label="Pause rolling text" />
    <div className="ticker-window" aria-hidden="true">
      <div className="ticker-track"><TypeStrip /><TypeStrip /></div>
    </div>
    <label className="key motion-label" htmlFor="pause-ticker" title="Pause or resume rolling text">
      <span className="key-cap"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path className="pause-icon" d="M6 5h4v14H6zm8 0h4v14h-4z" />
        <path className="play-icon" d="m7 4 13 8-13 8z" />
      </svg></span>
    </label>
  </div>;
}
