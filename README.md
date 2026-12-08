# Federated Analytics website

Static site (originally exported from the Federated Analytics WordPress site, formerly federated-analytics.ac.uk /
co-connect.ac.uk), published with GitHub Pages from the root of the `main` branch at https://federated-research.github.io/.

## Paths

All internal links and assets use page-relative paths (e.g. `../assets/css/base.css`), so the site works unchanged
at a domain root, under a sub-path, or on a custom domain.

The only absolute URLs are the ones that must be absolute: `<link rel="canonical">`, OpenGraph/Twitter `<meta>` tags and
the JSON-LD structured data, which all use `https://federated-research.github.io/`.

### Moving to a custom domain

1. Add a `CNAME` file containing the domain (e.g. `fed-a.org`).
2. Replace `https://federated-research.github.io` with the new origin in every HTML file (canonical/OG/JSON-LD URLs and a
   few visible link labels).
3. Point DNS at GitHub Pages and set the custom domain under Settings → Pages.

## Layout

- `assets/css/base.css` – accessibility toolbar, WordPress globals, layout core and site colours/typography.
- `assets/css/theme.css` – widget styles, the Virtue theme (incl. print styles), icon font and theme customisations.
- Each page keeps a small inline `<style id="page-css">` with its own layout rules, loaded between the two files so the
  original cascade order is preserved.
- `assets/js/site.js` – entrance animations, toggles/accordions and image carousels (replaces Elementor's JavaScript).
- `assets/js/theme/` – the Virtue theme's scripts (mobile menu, sticky header, galleries, lightbox).
- `assets/vendor/` – third-party scripts: jQuery (+ Migrate, still needed by the theme), Masonry, imagesLoaded, hoverIntent,
  Swiper 8, and the WP Accessibility toolbar (statistics tracking disabled; it has no server to report to).
- `assets/images/` – all content images (formerly `wp-content/uploads/`); `assets/images/theme/` – theme UI images.
- `assets/fonts/` – icon fonts. Text fonts (Roboto, Lato) come from Google Fonts, limited to the weights the site uses.

Class names such as `elementor-*` are kept from the original markup; they are now just styling hooks.
WordPress search, comments, REST API and admin endpoints do not exist on this static site.
