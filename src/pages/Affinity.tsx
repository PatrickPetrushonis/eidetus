import { Link } from 'react-router-dom';

import { PageSection } from '../components/PageSection';
import { Sigil } from '../components/Sigil';
import { CALENDAR_MONTHS, getAffinity, neighbor, ordinal } from '../data/affinities';
import type { Affinity as AffinityData } from '../data/affinities';

// One affinity: its sigil, calendar month, appearance, fighting style, abilities and relations.
// Nothing here refers to a character or an event of a volume.
const Affinity = ({ affinity }: { affinity: AffinityData }) => {
  const rival = getAffinity(affinity.rival);
  const previous = neighbor(affinity, -1);
  const next = neighbor(affinity, 1);
  const isNeutral = affinity.polarity === 'Neutral';

  const profile = [
    { term: 'Weapon', detail: affinity.weapon },
    {
      term: 'Fighting style',
      detail: `${affinity.fightingStyle.name}: ${affinity.fightingStyle.description}`,
    },
    { term: 'Symbol', detail: affinity.symbol },
    { term: 'Color', detail: affinity.color },
    { term: 'Texture', detail: affinity.texture },
    { term: 'Scent', detail: affinity.scent },
    { term: 'Movement', detail: affinity.movement },
  ];
  if (affinity.density !== null) profile.push({ term: 'Density', detail: affinity.density });

  return (
    <div className="content content--page">
      <PageSection>
        <article className="card affinity">
          <Sigil slug={affinity.slug} />
          <h1>{affinity.name}</h1>
          <p className="affinity__tagline">{affinity.tagline}</p>
          <p className="affinity__month">
            {ordinal(affinity.month)} lunar month, {CALENDAR_MONTHS[affinity.month - 1]} ·{' '}
            {affinity.polarity}
            {affinity.transition !== null ? ` (${affinity.transition})` : ''} · {affinity.theme}
          </p>

          <h2>Profile</h2>
          <dl className="facts">
            {profile.map(({ term, detail }) => (
              <div className="facts__row" key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>

          <h2>Abilities</h2>
          <ul className="tile-grid">
            {affinity.abilities.map((ability) => (
              <li className="tile" key={ability.name}>
                <h3 className="tile__title">{ability.name}</h3>
                <p>{ability.description}</p>
              </li>
            ))}
          </ul>

          <h2>{isNeutral ? 'Pairing and allies' : 'Rival and allies'}</h2>
          <p>
            {isNeutral ? 'Paired with' : 'Rival'}:{' '}
            <Link to={`/affinities/${rival.slug}`}>{rival.name}</Link>.{' '}
            {affinity.allies.length > 0 ? (
              <>
                Allies:{' '}
                {affinity.allies.map((slug, index) => (
                  <span key={slug}>
                    {index > 0 && ', '}
                    <Link to={`/affinities/${slug}`}>{getAffinity(slug).name}</Link>
                  </span>
                ))}
                .
              </>
            ) : null}
            {isNeutral ? 'No allies.' : null}
          </p>
          <p>
            <Link to="/affinities#rivals">All rival pairs</Link>
          </p>
        </article>

        <nav className="card pager" aria-label="Affinities">
          <Link to={`/affinities/${previous.slug}`}>&larr; {previous.name}</Link>
          <Link to="/affinities">All affinities</Link>
          <Link to={`/affinities/${next.slug}`}>{next.name} &rarr;</Link>
        </nav>
      </PageSection>
    </div>
  );
};

export default Affinity;
