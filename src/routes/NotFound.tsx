import { WindowTitle } from '../components/Desktop';
import { Link } from 'react-router';
import { Arrow } from '../components/Shared';

export default function NotFound() {
  return <section className="frame inner-page not-found">
    <WindowTitle icon="document">Page missing.</WindowTitle>
    <p>That address might be out of date. The project index is a good place to pick up the thread.</p>
    <div className="cover-links">
      <Link className="key button" to="/work"><span className="key-cap">Project index <Arrow /></span></Link>
      <Link className="key text-link" to="/"><span className="key-cap">Back home <Arrow /></span></Link>
    </div>
  </section>;
}
