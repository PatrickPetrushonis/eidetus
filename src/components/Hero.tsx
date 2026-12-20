import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAffinity } from '../data/affinities';
import type { AffinitySlug } from '../data/affinities';
import { trackPointer } from '../utils/parallax';
import { Sigil } from './Sigil';

// The affinity links in calendar order: the first six down the right side of the mosaic and the
// last six up the left side. Each entry's class places the link.
const RING: readonly { slug: AffinitySlug; className: string }[] = [
  { slug: 'blood', className: 'hero__link hero__link--blood' },
  { slug: 'space', className: 'hero__link hero__link--space' },
  { slug: 'fire', className: 'hero__link hero__link--fire' },
  { slug: 'light', className: 'hero__link hero__link--light' },
  { slug: 'spirit', className: 'hero__link hero__link--spirit' },
  { slug: 'earth', className: 'hero__link hero__link--earth' },
  { slug: 'poison', className: 'hero__link hero__link--poison' },
  { slug: 'time', className: 'hero__link hero__link--time' },
  { slug: 'ice', className: 'hero__link hero__link--ice' },
  { slug: 'dark', className: 'hero__link hero__link--dark' },
  { slug: 'electric', className: 'hero__link hero__link--electric' },
  { slug: 'air', className: 'hero__link hero__link--air' },
];

const PROMPT = 'Choose an affinity to read its profile.';

// The home page hero: the mosaic of the book cover as five layers that shift with the pointer, the
// left and right halves in front, ringed by a link to each affinity page.
export function Hero() {
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<AffinitySlug | null>(null);

  useEffect(() => {
    const area = areaRef.current;
    const stage = stageRef.current;
    if (area === null || stage === null) {
      return undefined;
    }
    return trackPointer(area, stage);
  }, []);

  const current = active === null ? null : getAffinity(active);

  return (
    <div className="card hero" ref={areaRef}>
      <h1>The Eidetus Companion</h1>
      <div className="hero__stage" ref={stageRef}>
        <div className="hero__frame">
          <img
            className="hero__layer hero__layer--underglow"
            src="/app/img/mosaic-underglow.webp"
            width={626}
            height={1745}
            alt=""
            draggable={false}
          />
          <img
            className="hero__layer hero__layer--triangles-1"
            src="/app/img/mosaic-triangles-1.webp"
            width={522}
            height={1183}
            alt=""
            draggable={false}
          />
          <img
            className="hero__layer hero__layer--triangles-2"
            src="/app/img/mosaic-triangles-2.webp"
            width={393}
            height={1154}
            alt=""
            draggable={false}
          />
          <img
            className="hero__layer hero__layer--left"
            src="/app/img/mosaic-left.webp"
            width={819}
            height={1420}
            alt=""
            draggable={false}
          />
          <img
            className="hero__layer hero__layer--right"
            src="/app/img/mosaic-right.webp"
            width={802}
            height={1418}
            alt=""
            draggable={false}
          />
        </div>
        <nav aria-label="The twelve affinities">
          <ul className="hero__ring">
            {RING.map((entry) => {
              const affinity = getAffinity(entry.slug);
              return (
                <li key={entry.slug}>
                  <Link
                    className={entry.className}
                    to={`/affinities/${entry.slug}`}
                    aria-label={`${affinity.name} affinity`}
                    onPointerEnter={() => setActive(entry.slug)}
                    onPointerLeave={() => setActive(null)}
                    onFocus={() => setActive(entry.slug)}
                    onBlur={() => setActive(null)}
                  >
                    <Sigil slug={entry.slug} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <p className="hero__caption">
        {current === null ? PROMPT : `${current.name}: ${current.theme}`}
      </p>
      <p className="page-lead">
        A companion to the Eidetus series: the twelve affinities, a quiz to find yours, and more of
        the world as each volume is published.
      </p>
    </div>
  );
}
