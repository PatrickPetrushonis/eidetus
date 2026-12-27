# Style profile: eidetus

Profile for `scss_style_guide.md` (§16). It holds every fact specific to eidetus (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-03. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

## 0.18 Layout audit

Routes `layout_audit.py` opens, at 375px, 768px, 1024px, 1280px and at each `$…-screen` value and one pixel less. It also opens every route a link reaches.

| Route | Note |
|---|---|
| `/` | Home page |
| `/affinities` | Affinities index |
| `/affinities/quiz` | Affinity quiz |
| `/affinities/blood` | An affinity page |

## 0.18 Layout audit exceptions

Intended, approved differences from the original build. A row ending in `@LOW-HIGH` covers only those widths, inclusive.

| Item | Reason |
|---|---|
| `* { font-family }` | `$default-font` is `sans-serif`; the original named Oxygen first for text and links, loaded no font file and rendered sans-serif. The h1 is set in the brand font EIDETUS P22 Sting (owner, 2026-12-26). |
| `bar a "EIDETUS" { font-size } @375-767` | The logo is a `.button` link in the pack `Header`; the buttons pack's `.button` takes `padding: 11px 22px` where the original took `padding: 11px`, and `font-size: 14px` below `$small-screen` where the original took 16px. |
| `bar a "EIDETUS" { padding-right } @375-1366` | The logo is a `.button` link in the pack `Header`; the buttons pack's `.button` takes `padding: 11px 22px` where the original took `padding: 11px`. |
| `bar a "EIDETUS" { padding-left } @375-1366` | As above. |
| `bar a "EIDETUS" { text-transform } @375-1366` | The logo is uppercase (owner, 2026-12-14). |
| `bar a "EIDETUS" { font-family } @375-1366` | The logo is set in the brand font EIDETUS P22 Sting, loaded from `public/app/fonts` (owner, 2026-12-26). |
| `bar a "EIDETUS" { box } @375-1366` | The padding and the uppercase widen the logo link from 106px to 128px. |
| `body h1 "Under Construction" { * } @375-1366` | The shell now renders a main landmark that the original lacked; the audit keys the heading under main, so it is reported missing here and its replacement under main is counted as added and not compared (owner, 2026-12-26). |
| `body p "Exciting updates coming soon!" { * } @375-1366` | The shell now renders a main landmark that the original lacked; the audit keys the heading under main, so it is reported missing here and its replacement under main is counted as added and not compared (owner, 2026-12-26). |
| `body h1 "404 - Page Not Found" { * } @375-1366` | The not-found page is the notice circle with the heading 404 and the line A forgotten space between spaces; the original's read 404 - Page Not Found (owner, 2026-12-26). |
| `body p "The page you're looking for doesn't exis" { * } @375-1366` | The not-found page is the notice circle with the heading 404 and the line A forgotten space between spaces; the original's read 404 - Page Not Found (owner, 2026-12-26). |
| `#fixed-top { covered } @375-1366` | The original's not-found page started its first text under the fixed header; the current one starts at 339px, below the 65px bar (owner, 2026-12-26). |
| `#fonts { loaded } @375-1366` | The brand font EIDETUS P22 Sting loads for the header logo and the h1 (owner, 2026-12-26). |

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/ and components/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
└── components/
    ├── _typography.scss  _page.scss  _header.scss  _nav.scss  _theme-toggle.scss
    ├── _footer.scss  _buttons.scss  _sections.scss  _cards.scss  _home.scss  _hero.scss  _affinity.scss  _quiz.scss
    └── _buttons-tokens.scss  _cards-tokens.scss  _footer-tokens.scss  _header-tokens.scss  _hero-tokens.scss  _nav-tokens.scss  _sections-tokens.scss  _theme-toggle-tokens.scss
```

## 1.4 Reference site

The reference site is the base site. These partials are copies of its files with the differences below. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: no `$prose-*` tokens; the site's own palette and `$heading-font` |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | new here |
| `base/_grid` | identical |
| `components/_header` | differs: no `.header-controls__nav-toggle`, `.nav-icon`, or list rules; the site's colors; comments |
| `components/_nav` | new here: the `nav-styles` pack's copy, with its token partial |
| `components/_theme-toggle` | identical (the `theme-toggle-styles` pack) |
| `components/_buttons` | differs: the site's button and its colors; comments |
| `components/_footer` | differs: the values of `_footer-tokens.scss` |
| `components/_sections` | differs: no `.section__rule--*`, no `.flex__small--alt`, no `hr:after` rule; the notice circle |
| `components/_page`, `components/_typography` | new here |
| `components/_cards`, `components/_home`, `components/_affinity`, `components/_quiz` | new here: the content pages, with `_cards-tokens` |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`light`, `mild`, `mid`, `dark`), `secondary` (`mid`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Translucent tones | `$inset-shadow`, `$text-shadow-soft`, `$text-shadow-button` |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Breakpoints | `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px, `$nav-screen` (equal to `$small-screen`) |
| Fonts | `$font-family`: the system stack `-apple-system`, `BlinkMacSystemFont`, `'Segoe UI'`, `'Roboto'`, `'Oxygen'`, `'Ubuntu'`, `'Cantarell'`, `'Fira Sans'`, `'Droid Sans'`, `'Helvetica Neue'`, `sans-serif`; `$default-font` `sans-serif`; `$heading-font` `Georgia, 'Times New Roman', serif`; `$brand-font` `'EIDETUS P22 Sting', sans-serif` (header logo and h1) |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-height-mobile` 65px, `$footer-height` 55px |
| Controls | `$nav-toggle-size` 28px |
| Motion | `$transition` (`all 0.3s ease-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$button-return-top`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-height` is 0: the header is fixed, so the shared page shell reserves no top padding. `$header-height-mobile` equals the header's `.button` box (16px line-height + 2 × `$space-sm` padding + 2 × 2px border = 42px) + 2 × `$space-sm` margins + the 1px border = 65px; the theme toggle (42px + 2 × `$space-sm` margins + the border) is also 65px. From `$small-screen` up, `.header-container--slim` cuts the button's margins to 6px and the bar is 55px. A change to `.button` padding, border, line-height, or header margins updates the matching token in the same change. `.content` is `100vh` less `$footer-height`: the footer reserved below it (§12.1) brings the page to `100vh`, so the circle is centered in the view.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); it is not a constant. The scroll threshold `100` appears in `Header.tsx` and `ScrollToTop.tsx` and mirrors no CSS value.

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container`, anything inside them, `.button`, `.button__return-top`, `.main-container` (the page gradient), `.section__content--notice` and `.card`. The site's pages show its original colors only (3.6): the page gradient, the bars, the buttons, the circle and the panels are fixed colors in both themes. Text keeps the shadows it had before migration (guide 9.1.4): headings (`color(gray, jet)`, 1px 1px 2px), `p`, `a`, `span`, `small`, `ul` and `li` (`$text-shadow-soft`) and `.button` (`$text-shadow-button`, and on hover `color(gray, light)`).

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background (the page itself is the gradient in `_page.scss`) | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#254fb5` | primary-light `#4885fd` |
| `focus` | Focus outline | primary-mild `#254fb5` | primary-light `#4885fd` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, card and panel borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills | gray-jet `#21262b` | gray-mid `#5a6877` |

The gray roles are the gray palette the sites share (owner, 2026-12-14). The dark column's `link` is the original link `#4885fd`. `primary-mild` is a role tone the pages never show.

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.ts` (and `TOGGLE` in the `index.html` script) is `false`, so the site shows only in `DEFAULT_THEME` (`dark`, the site's original colors) and `Header.tsx` does not render `ThemeToggle.tsx`. With the flag `true` the component flips `data-theme` through `utils/theme.ts` and saves the choice. `index.html` and `utils/theme.ts` hard-code the same `localStorage` key (`theme`), flag and default.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes, except the exempt roles below:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 6.53 | 13.58, 7.10, **4.39** |
| `focus`, `border-strong`, `fill-strong` | 3 | 6.53, 5.08, 13.58 | 4.39, 7.10, **2.67** |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

The site's colors are its original colors (3.6) except the gray tones, which are the gray palette the sites share (owner, 2026-12-14), and the header button's fill, which is the header's own `gray` `jet` (`#21262b`), set by request on 2026-12-03; the rest is measured, not fitted: `#f0f2f3` on the button fill `#357cac` is 4.04:1, the heading `#4885fd` on the circle `#21262b` is 4.39:1, the link in the circle `#51a6af` is 5.39:1, and `#f0f2f3` on the bars and the circle `#21262b` is 13.58:1. Running text on the content pages sits in `.card` panels (`#21262b`): `#f0f2f3` is 13.58:1, the heading `#4885fd` is 4.39:1, the link `#51a6af` is 5.39:1 and the muted `#a9b2bc` is 7.10:1; the checker reads roles only, so these are a visual review.

Exempt roles, listed in §15.9: dark `link` (4.39:1 against `surface`, the original link color) and dark `fill-strong` (2.67:1). A link keeps its bold weight and underlines on hover; no rule uses `fill-strong`.

## 3.6 Color audit exceptions

A row names a selector and property the original colored and the new stylesheet colors differently; the reason records the approved change.

| Selector and property | Reason |
|---|---|
| `.button__return-top { background-color }` | The return-to-top button takes the site's button color (`#357cac`) as its fill (owner decision). |
| `.button { border }` | The button border is the site's link blue (`#4885fd`) and its glow is `gray` `light` (owner, 2026-12-14). |
| `.button { box-shadow }` | The button glow is `0 0 4px` in `gray` `light`; the original glow was `#4885fd` (owner, 2026-12-14). |
| `.section__content--construction { * }` | The original's notice circle is the class `.section__content--notice` here, with the same background, border, text and shadow colors (owner, 2026-12-27). |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#eaeaea` | `#f0f2f3` | `gray` `light` of the gray palette the sites share (owner, 2026-12-14). |
| `#b3b5ad` | `#a9b2bc` | `gray` `mild` of the gray palette the sites share (owner, 2026-12-14). |
| `#32342e` | `#5a6877` | `gray` `mid` of the gray palette the sites share (owner, 2026-12-14). |
| `#4a4c44` | `#434c56` | `gray` `dark` of the gray palette the sites share (owner, 2026-12-14). |
| `#2e2e29` | `#21262b` | `gray` `jet` of the gray palette the sites share (owner, 2026-12-14). |
| `#ffffff` | `#f0f2f3` | `mono` `paper`, the return-to-top arrow, is `gray` `light` (owner, 2026-12-14: off-white in place of pure white). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

None. No rule wins by load order.

## 7.1 Rows outside the grid

None.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

None.

## 8.2 Hover and transitions

None.

## 9.1 Heading exceptions

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 42px; return-to-top is 44px; `.button` is 42px. The hamburger checkbox is 28px (`$nav-toggle-size`): it covers the 28px menu icon, and it renders only while `HEADER_NAV` lists an entry. A hero link is 14% of the stage: 45px on a 320px stage and 90px at the 640px maximum.

## 11.7 Status text

The quiz shows `.quiz__error` (`role="alert"`) when a question is unanswered: the message is text, with a rule beside it, so color is not the only signal.

## 11.8 Expanding regions and tabs

None. No component expands or switches content.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). The page-section component is `PageSection` (`PageSection.tsx`), rendering `.section__container > .section__content`. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height: the bottom padding of `#section-top` and the minimum height of `.content`. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.fixed` | markup (hard-coded) | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-open` | `Nav.tsx` | `.nav__menu` | `_nav.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |
| `.button--secondary` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.button--gray` | none; the buttons pack ships it | none | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`, `.button--secondary`, `.button--gray`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_typography` | element rules, `.header-logo` | Themed |
| `_page` | `.main-container`, `.content`, `.content--page`, `.page-lead` | Brand gradient |
| `_header` | `.header-container`, `.header-controls`, `.header-logo` | Brand bar |
| `_nav` | `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature`, `.social-icon__container`, `.social-icon` | Brand bar |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top` | Brand fills |
| `_sections` | `.section__container`, `.section__content`, `.content--center`, `.section__content--notice` | Themed; the circle brand |
| `_cards` | `.card`, `.tile`, `.tile__title`, `.tile__name`, `.tile__detail`, `.tile__link`, `.tile-grid`, `.tile-grid--pair` | Brand fills |
| `_home` | `.reading-order`, `.reading-order__cover`, `.reading-order__body`, `.reading-order__title`, `.reading-order__subtitle`, `.reading-order__status` | Brand fills |
| `_hero` | `.hero`, `.hero__stage`, `.hero__frame`, `.hero__layer`, `.hero__layer--underglow`, `.hero__layer--triangles-1`, `.hero__layer--triangles-2`, `.hero__layer--left`, `.hero__layer--right`, `.hero__ring`, `.hero__link`, `.hero__link--blood`, `.hero__link--space`, `.hero__link--fire`, `.hero__link--light`, `.hero__link--spirit`, `.hero__link--earth`, `.hero__link--poison`, `.hero__link--time`, `.hero__link--ice`, `.hero__link--dark`, `.hero__link--electric`, `.hero__link--air`, `.hero__caption` | Brand fills |
| `_affinity` | `.sigil`, `.sigil-grid`, `.pair`, `.pair__sides`, `.pair__side`, `.pair__versus`, `.affinity`, `.affinity__tagline`, `.affinity__month`, `.facts`, `.facts__row`, `.pager` | Brand fills |
| `_quiz` | `.quiz`, `.quiz__question`, `.quiz__fieldset`, `.quiz__prompt`, `.quiz__option`, `.quiz__error`, `.quiz__actions`, `.quiz-result`, `.quiz-result__label`, `.quiz-result__note`, `.quiz-scores` | Brand fills |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content`, `.skip-link` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0`, `.visually-hidden` | None |

Each page in `pages/` renders `.content` itself, and `NotFound.tsx` and `UnderConstruction.tsx` render a notice circle inside it; `PageSection.tsx` renders `.section__container`.

`Hero.tsx` sets `--hero-x`, `--hero-y` and `--hero-spread` on `.hero__stage` through `trackPointer` in `utils/parallax.ts`; `_hero.scss` turns them into the shift of each layer. A touch pointer or a reduced-motion setting leaves them at 0.

Markup hooks with no rule: `.nav__toggle-switch`.

`.nav__toggle-switch` is the hamburger checkbox in `Nav.tsx`; `_nav.scss` styles it by its `input[type='checkbox']` selector. The menu renders none of its markup while `HEADER_NAV` is empty.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`visible ? 'button__return-top is-visible' : 'button__return-top'`).

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong`, `dark:link` |
| `text-shadow files` | `components/_buttons-tokens.scss`, `components/_typography.scss`, `utilities/_variables.scss` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.

---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>
