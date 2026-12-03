# Style profile: eidetus

Profile for `scss_style_guide.md` (§16). It holds every fact specific to eidetus (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-03. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:map`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of these is Unknown until read (0.13): `utils/*`, `hooks/*`.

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
    ├── _header.scss  _theme-toggle.scss  _footer.scss
    └── _buttons.scss  _sections.scss
```

## 1.4 Reference site

The reference site is the base site (`patrick-petrushonis`, profile `style_profile_base_site.md`). These partials are copies of its files with the differences below. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins` | identical |
| `utilities/_variables` | differs: no `$prose-*` tokens |
| `utilities/_themes` | identical |
| `base/_base` | identical |
| `base/_app-root` | new here |
| `base/_grid` | identical |
| `components/_header` | differs: no `.header-controls__nav-toggle`, `.nav-icon`, or list rules; comments |
| `components/_theme-toggle` | differs: comments; right margin `$space-md` below `$small-screen` |
| `components/_buttons` | differs in comments only (file names of the scripts) |
| `components/_footer` | differs: no `.social-icon*` |
| `components/_sections` | differs: no `.section__rule--*`, no `.flex__small--alt`, no `hr:after` rule |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`light`, `mild`, `mid`, `dark`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` (both empty) |
| Breakpoints | `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 61px, `$header-height-mobile` 65px, `$footer-height` 55px, `$return-top-offset` |
| Motion | `$transition` (`all 0.3s ease-out`) |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container` (z-index) |

## 2.3 Derived values

`$header-height` equals the header's `.button` box (16px line-height + 2 × `$space-sm` padding = 38px) + 2 × `$space-sm` margins + the 1px border. `$header-height-mobile` equals the theme toggle (40px) + 2 × 12px margins + the border. A change to `.button` padding, line-height, or header margins updates the matching token in the same change.

The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); it is not a constant. The scroll threshold `100` appears in `Header.tsx` and `ScrollToTop.tsx` and mirrors no CSS value.

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container`, anything inside them, and the brand fills `.button`.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f5f5f5` | gray-jet `#212121` |
| `text` | Body text | gray-jet `#212121` | gray-light `#f5f5f5` |
| `text-muted` | Secondary text | gray-mid `#616161` | gray-mild `#bdbdbd` |
| `link` | Link text | primary-mild `#006cb2` | primary-light `#009bff` |
| `focus` | Focus outline | primary-mild `#006cb2` | primary-light `#009bff` |
| `border` | Structural lines | gray-mid `#616161` | gray-mid `#616161` |
| `border-subtle` | Dividers, card and panel borders | gray-mild `#bdbdbd` | gray-dark `#424242` |
| `border-strong` | Borders that signal state | gray-mid `#616161` | gray-mild `#bdbdbd` |
| `fill-strong` | Solid fills (return-to-top circle) | gray-jet `#212121` | gray-mid `#616161` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint. `ThemeToggle.tsx` flips it through `utils/theme.ts` and saves the choice. `index.html` and `utils/theme.ts` hard-code the same `localStorage` key (`theme`).

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 14.77, 5.68, 5.09 | 14.77, 8.57, 5.47 |
| `focus`, `border-strong`, `fill-strong` | 3 | 5.09, 5.68, 14.77 | 5.47, 8.57, **2.60** |
| `border`, `border-subtle` | none (structural) | 5.68, 1.72 | 2.60, 1.60 |

Light text on the brand bar (`#f5f5f5` on `#002e4c`) is 12.88:1.

Exempt role: dark `fill-strong` (2.60:1 against `surface`), listed in §15.9. Only `.button__return-top` uses `fill-strong`. The arrow icon's contrast against the fill is set in `icon-arrow-up.svg`, which the checker does not read.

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

`.section__title` sets its own alignment.

## 9.2 Long-form content

None. A scoped long-form block, with its tokens, is added under §1.1, §2.2 and §12.3 of this profile in the same change that first needs it.

## 11.5 Control sizes

The theme toggle is 38px (wide) and 40px (narrow); return-to-top is 44px; `.button` is 38px.

## 11.7 Status text

None. No component conveys status.

## 11.8 Expanding regions and tabs

None. No component expands or switches content.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). The page-section component is `PageSection` (`PageSection.tsx`), rendering `.section__container > .section__content`. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.fixed` | markup (hard-coded) | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_header` | `.header-container`, `.header-controls`, `.header-logo` | Brand bar |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `--moon`, `--sun` | Brand bar |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature` | Brand bar |
| `_buttons` | `.button`, `.button__return-top` | Brand text; themed fill on return-to-top |
| `_sections` | `.section__content`, `.section__title` | Themed |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0` | None |

Markup hooks with no rule: `.content`, `.section__container`.

The `.content` hook wraps the page in `Layout.tsx`. The `.section__container` hook wraps `.section__content` in `PageSection.tsx`.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`visible ? 'button__return-top is-visible' : 'button__return-top'`).

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong` |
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
