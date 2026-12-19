import { Link } from 'react-router-dom';

import { PageSection } from '../components/PageSection';
import { Sigil } from '../components/Sigil';
import {
  AFFINITIES,
  AFFINITY_PAIRS,
  CALENDAR_MONTHS,
  getAffinity,
  ordinal,
} from '../data/affinities';

// The affinities section: the twelve affinities, their rival pairs and the Psypher Calendar.
// Nothing here refers to a character or an event of a volume.
const Affinities = () => (
  <div className="content content--page">
    <PageSection>
      <div className="card">
        <h1>The Affinities</h1>
        <p className="page-lead">
          The twelve affinities follow a Yin-Yang structure that stresses balance over superiority.
          Five are Yang and five are Yin, each facing an opposite, while Earth and Air are neutral
          and keep any one affinity from overwhelming the rest. Strength comes from adaptability,
          creativity and tactical mastery, not raw power.
        </p>
        <p className="page-lead">
          Mastery is not about overpowering another affinity but about understanding how to
          counter, redirect or enhance it.
        </p>
      </div>

      <div className="card">
        <h2>The twelve affinities</h2>
        <ul className="sigil-grid">
          {AFFINITIES.map((affinity) => (
            <li className="tile" key={affinity.slug}>
              <Link className="tile__link" to={`/affinities/${affinity.slug}`}>
                <Sigil slug={affinity.slug} />
                <span className="tile__name">{affinity.name}</span>
                <span className="tile__detail">{ordinal(affinity.month)} lunar month</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="page-lead">
          Not sure where you fall? <Link to="/affinities/quiz">Take the affinity quiz.</Link>
        </p>
      </div>

      <div className="card" id="rivals">
        <h2>Rival pairs</h2>
        <p className="page-lead">
          Each affinity has one rival. The pairs define fundamental conflicts of existence, but
          rivals are not rigid enemies: they are the interplay that keeps the constellation in
          balance. Beyond its rival, an affinity shares effects with up to two allied affinities.
          Light, for instance, allies with Fire and Space. Earth and Air have no allies.
        </p>
        <ul className="tile-grid tile-grid--pair">
          {AFFINITY_PAIRS.map((pair) => {
            const first = getAffinity(pair.first);
            const second = getAffinity(pair.second);
            return (
              <li className="tile pair" key={pair.first}>
                <div className="pair__sides">
                  <Link className="pair__side" to={`/affinities/${first.slug}`}>
                    <Sigil slug={first.slug} />
                    {first.name}
                  </Link>
                  <span className="pair__versus">and</span>
                  <Link className="pair__side" to={`/affinities/${second.slug}`}>
                    <Sigil slug={second.slug} />
                    {second.name}
                  </Link>
                </div>
                <p>{pair.text}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card" id="calendar">
        <h2>The Psypher Calendar</h2>
        <p className="page-lead">
          The Psypher Calendar has twelve lunar months, each tied to one affinity. Month 1, Blood,
          falls in April, and the year ends with Air in March. Five Yang months come first, then
          Earth at month 6 as the Yang-to-Yin transition, then five Yin months, and Air at month 12
          as the Yin-to-Yang transition. Month 4, Light, falls at full summer; month 7, Poison, at
          the onset of winter; and month 10, Dark, at the beginning of the spring thaw.
        </p>
        <ol className="tile-grid tile-grid--pair">
          {AFFINITIES.map((affinity) => (
            <li className="tile" key={affinity.slug}>
              <p className="tile__detail">
                Month {affinity.month} · {CALENDAR_MONTHS[affinity.month - 1]}
              </p>
              <h3 className="tile__title">
                <Link to={`/affinities/${affinity.slug}`}>{affinity.name}</Link>
              </h3>
              <p className="tile__detail">
                {affinity.polarity}
                {affinity.transition !== null ? ` (${affinity.transition})` : ''} · {affinity.theme}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </PageSection>
  </div>
);

export default Affinities;
