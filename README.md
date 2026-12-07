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

Note: the export omitted the Elementor plugin's CSS/JS; those files were copied from the live site so the layout renders.
The WordPress search, comments, REST API and admin endpoints do not work on a static host.
