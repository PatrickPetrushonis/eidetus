import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useScrolledPast } from '../hooks/useScrolledPast';
import { scrollToTop } from '../utils/scroll';
import { ThemeToggle } from './ThemeToggle';

// Fixed brand bar. .header-container--slim is set past 100px of scroll.
// The logo scrolls to the top on the home page and links home elsewhere.
export function Header() {
  const slim = useScrolledPast(100);
  const isHomePage = useLocation().pathname === '/';

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTop();
  };

  return (
    <div
      className={slim ? 'header-container fixed header-container--slim' : 'header-container fixed'}
      id="site-header"
    >
      <div className="header-controls">
        <div className="header-logo">
          {isHomePage ? (
            <a className="button" href="#section-top" onClick={handleLogoClick}>
              EIDETUS
            </a>
          ) : (
            <Link className="button" to="/">
              EIDETUS
            </Link>
          )}
        </div>

        <ThemeToggle />
      </div>
    </div>
  );
}
