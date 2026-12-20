// The volumes of the series in reading order, with their release dates. A release whose date has
// not passed when the site is built shows as unreleased. The date is compared with the build time
// (__BUILD_TIME__, set in vite.config.ts), not with the visitor's clock, so the site is rebuilt by
// hand on each release date to show the release.

export interface Release {
  id: string;
  label: string;
  title: string | null;
  summary: string;
  note: string | null;
  // ISO 8601 date and time in UTC; null until a date is announced.
  releaseDate: string | null;
  // Where the volume is read; null when it has no reading page.
  readUrl: string | null;
  // Whether the home page lists the volume. A volume with no announced date is not listed.
  listed: boolean;
  // A cover image under public/, or null when the volume has none.
  cover: string | null;
}

export const RELEASES: readonly Release[] = [
  {
    id: 'volume-1',
    label: 'Volume 1',
    title: 'Eidetus: Fracture',
    summary:
      'Lily and Luce, psypher twins raised in the ruins of Rutsubo, enroll in the Atelier, an academy in the floating city of Arkadia. They train in the twelve affinities, each a way of turning memory into power, but what they truly seek is to understand the bond they’ve shared since childhood, a link that lets each feel what the other feels.',
    note: 'Published in serial.',
    releaseDate: '2027-01-01T17:00:00Z',
    readUrl: 'https://patrickpetrushonis.com/volumes/1/',
    listed: true,
    cover: '/app/img/volume-1-cover.webp',
  },
  {
    id: 'volume-2',
    label: 'Volume 2',
    title: null,
    summary: 'Follows Volume 1.',
    note: null,
    releaseDate: null,
    readUrl: null,
    listed: false,
    cover: null,
  },
  {
    id: 'volume-3',
    label: 'Volume 3',
    title: null,
    summary: 'Follows Volume 2.',
    note: null,
    releaseDate: null,
    readUrl: null,
    listed: false,
    cover: null,
  },
  {
    id: 'prequel',
    label: 'Prequel',
    title: null,
    summary: 'Set about 20 years before Volume 1. Read it after Volume 3.',
    note: null,
    releaseDate: null,
    readUrl: null,
    listed: false,
    cover: null,
  },
];

const BUILD_TIME = Date.parse(__BUILD_TIME__);

export function isReleased(release: Release): boolean {
  return release.releaseDate !== null && Date.parse(release.releaseDate) <= BUILD_TIME;
}

// The release date as written text, or null while no date is announced.
export function formatReleaseDate(release: Release): string | null {
  if (release.releaseDate === null) return null;
  return new Date(release.releaseDate).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });
}

// One line on where a release stands.
export function releaseStatus(release: Release): string {
  if (isReleased(release)) return 'Available now.';
  const date = formatReleaseDate(release);
  return date === null ? 'Release date to be announced.' : `Releases ${date}.`;
}
