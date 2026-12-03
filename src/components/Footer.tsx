import type { Ref } from 'react';

interface FooterProps {
  ref: Ref<HTMLDivElement>;
}

export function Footer({ ref }: FooterProps) {
  return (
    <div className="footer-container" ref={ref}>
      <div className="footer-controls">
        <span className="footer-signature">
          Copyright © Patrick William Petrushonis.
          <br className="mobile-only" />
          <span className="hide-on-mobile__inline">&nbsp;</span>
          All rights reserved.
        </span>
      </div>
    </div>
  );
}
