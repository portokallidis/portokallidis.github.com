import { Link } from 'react-router';
import { Arrow } from '../components/Shared';

export default function NotFound() {
  return <section className="frame inner-page not-found">
    <h1>Page missing<span className="stop">.</span></h1>
    <p>That address might be out of date. The project index is a good place to pick up the thread.</p>
    <div className="cover-links">
      <Link className="key" to="/work/"><span className="key-cap">Project index <Arrow /></span></Link>
      <Link className="text-link" to="/">Back home <Arrow /></Link>
    </div>
  </section>;
}
