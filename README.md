# feda

Static copy of the Federated Analytics WordPress site (formerly federated-analytics.ac.uk / co-connect.ac.uk),
published with GitHub Pages at https://federated-research.github.io/feda/ from the root of the `main` branch.

## Updating from a new WordPress export

1. Copy the export's contents into the repository root (keep `.nojekyll`, `README.md`, `tools/`).
2. Rewrite the old absolute URLs so they work under `/feda/`:

   ```sh
   python3 tools/rewrite_urls.py .
   ```

3. Commit and push to `main`; Pages redeploys automatically.

If the site moves to its own domain, change `BASE`/`ABS` in `tools/rewrite_urls.py` (e.g. to `""` and the new domain) and add a `CNAME` file.

## Styles

All site-wide CSS lives in two hand-editable files (pruned of unused WordPress/Elementor/Virtue rules):

- `assets/css/base.css` – accessibility toolbar, WordPress globals, Elementor core and the Elementor kit (site colours/typography).
- `assets/css/theme.css` – Elementor widget styles, the Virtue theme (incl. print styles), icon font and theme customisations.

Each Elementor-built page keeps a small inline `<style id="elementor-page-css">` with its own layout rules, loaded between the two files
so the original cascade order is preserved. Icon fonts are in `assets/fonts/`.

A few files under `wp-content/plugins/elementor/` are still loaded on demand by Elementor's JavaScript (lightbox, dialog, swiper) and must stay.

Note: the export omitted some Elementor CSS/JS; those files were copied from the live site.
Re-importing a fresh WordPress export would bring back the old stylesheets and undo this clean-up.
The WordPress search, comments, REST API and admin endpoints do not work on a static host.
