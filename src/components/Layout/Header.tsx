import { useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { smoothScrollTo, useSlimHeader } from '../../utils/scroll';

const Header = ({ pageRef: _pageRef }: { pageRef?: string }) => {
  const [, setIsNavOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isSlim = useSlimHeader(100); // Add slim class when scrolled past 100px

  const handleLogoClick = (e: MouseEvent) => {
    if (isHomePage) {
      e.preventDefault();
      smoothScrollTo('#section-top', 77);
    }
    setIsNavOpen(false);
  };

  return (
    <div className={`header-container fixed ${isSlim ? 'header-container--slim' : ''}`}>
      <div className="header-controls">
        <div className="header-logo">
          {isHomePage ? (
            <a 
              className="button" 
              href="#section-top"
              onClick={handleLogoClick}
            >
              EIDETUS
            </a>
          ) : (
            <Link 
              className="button" 
              to="/"
              onClick={() => setIsNavOpen(false)}
            >
              EIDETUS
            </Link>
          )}
        </div>
        
        {/*<div className="header-controls__nav-toggle">
          <input 
            type="checkbox" 
            name="nav-toggle" 
            checked={isNavOpen}
            onChange={handleNavToggle}
          />
          <span className="nav-icon"></span>
        </div>
        
        <ul className={isNavOpen ? 'show-nav' : ''}>
          <li>
            <a 
              className="button" 
              href="#section-about"
              data-scroll="true"
              onClick={(e) => handleScrollClick(e, '#section-about')}
            >
              About
            </a>
          </li>
          <li>
            <a 
              className="button" 
              href="#section-contact"
              data-scroll="true"
              onClick={(e) => handleScrollClick(e, '#section-contact')}
            >
              Contact
            </a>
          </li>
        </ul>*/}
      </div>
    </div>
  );
};

export default Header;