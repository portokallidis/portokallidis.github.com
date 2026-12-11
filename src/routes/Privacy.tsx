import { WindowTitle } from '../components/Desktop';
import { contact } from '../content';

export default function Privacy() {
  return <div className="frame inner-page">
    <header className="page-intro"><WindowTitle icon="document">Site privacy.</WindowTitle></header>
    <article className="prose privacy-copy">
      <h2>Reading the site</h2>
      <p>These pages, fonts, and illustrations come from the portfolio’s host. The site uses no analytics, advertising, or application cookies. The hosting provider may receive technical details such as your IP address when it delivers a page.</p>
      <h2>Getting in touch</h2>
      <p>The email link opens your mail app. Your email provider and mine handle the message you choose to send. For questions about the site, <a href={'mailto:' + contact.email}>email me</a>.</p>
      <h2>Following a link</h2>
      <p>Project references, research publications, and my GitHub profile open on other websites. Those sites have their own privacy practices.</p>
    </article>
  </div>;
}
