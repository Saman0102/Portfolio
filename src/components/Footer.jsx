import { Link } from 'react-router';
import { NAV_LINKS } from '../data/navigation';
import { SOCIAL_LINKS } from '../data/socials';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <nav className="footer-nav" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        {NAV_LINKS.map(({ to, label }) => (
          <Link key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="footer-social">
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            {...(href.startsWith("http") && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
          >
            <Icon aria-hidden="true" />
          </a>
        ))}
      </div>

      <span className="footer-name">Saman Bilas Pant</span>
      <span className="footer-copy">© {YEAR} All rights reserved</span>
      <span className="footer-cr"></span>
    </footer>
  );
}
