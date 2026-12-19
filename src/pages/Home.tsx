import { Link } from 'react-router-dom';

import { PageSection } from '../components/PageSection';
import { RELEASES, isReleased, releaseStatus } from '../data/releases';

// The series hub: what the series is, where to begin, and the volumes in reading order.
const Home = () => {
  const first = RELEASES[0];

  return (
    <div className="content content--page">
      <PageSection>
        <div className="card">
          <h1>The Eidetus Companion</h1>
          <p className="page-lead">
            A companion to the Eidetus series: the twelve affinities, a quiz to find yours, and more
            of the world as each volume is published.
          </p>
        </div>

        <div className="card">
          <ul className="tile-grid tile-grid--pair">
            <li className="tile">
              <h2 className="tile__title">New here?</h2>
              <p>
                Start with Volume 1, then explore the twelve affinities. Nothing on this site
                spoils a volume you have not read.
              </p>
              {first.readUrl !== null && isReleased(first) ? (
                <a className="button button--primary" href={first.readUrl}>
                  Start reading
                </a>
              ) : (
                <p>{releaseStatus(first)}</p>
              )}
            </li>
            <li className="tile">
              <h2 className="tile__title">Find your affinity</h2>
              <p>Six questions place you among the twelve affinities.</p>
              <Link className="button button--primary" to="/affinities/quiz">
                Take the quiz
              </Link>
            </li>
          </ul>
        </div>

        <div className="card">
          <h2>Reading order</h2>
          <ol className="tile-grid">
            {RELEASES.map((release) => (
              <li className="tile reading-order" key={release.id}>
                {release.cover !== null && (
                  <img
                    className="reading-order__cover"
                    src={release.cover}
                    alt={`Cover of ${release.title ?? release.label}`}
                  />
                )}
                <div className="reading-order__body">
                  <h3 className="reading-order__title">{release.label}</h3>
                  {release.title !== null && (
                    <p className="reading-order__subtitle">{release.title}</p>
                  )}
                  <p className="reading-order__status">{releaseStatus(release)}</p>
                  <p>{release.summary}</p>
                  {release.note !== null && <p>{release.note}</p>}
                  {isReleased(release) && release.readUrl !== null && (
                    <a href={release.readUrl}>Read {release.label}</a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageSection>
    </div>
  );
};

export default Home;
